import {
  users,
  institutions,
  programs,
  applications,
  payments,
  savedPrograms,
  searchHistory,
  notifications,
  services,
  serviceOrders,
  type User,
  type UpsertUser,
  type Institution,
  type InsertInstitution,
  type Program,
  type InsertProgram,
  type Application,
  type InsertApplication,
  type Payment,
  type InsertPayment,
  type SavedProgram,
  type InsertSavedProgram,
  type SearchHistory,
  type InsertSearchHistory,
  type Notification,
  type InsertNotification,
  type Service,
  type InsertService,
  type ServiceOrder,
  type InsertServiceOrder,
  type ProgramSearchParams,
} from "@shared/schema";
import { db } from "./db";
import { eq, and, like, gte, lte, desc, asc, sql, or, ilike, inArray, count } from "drizzle-orm";

// Interface for storage operations
export interface IStorage {
  // User operations (Required for Replit Auth)
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  
  // Institution operations
  createInstitution(institution: InsertInstitution): Promise<Institution>;
  getInstitutions(): Promise<Institution[]>;
  getInstitutionById(id: string): Promise<Institution | undefined>;
  updateInstitution(id: string, updates: Partial<InsertInstitution>): Promise<Institution>;
  
  // Program operations
  createProgram(program: InsertProgram): Promise<Program>;
  getPrograms(): Promise<Program[]>;
  getProgramById(id: string): Promise<Program | undefined>;
  searchPrograms(filters: ProgramSearchParams): Promise<{ programs: (Program & { institution: Institution })[], total: number }>;
  updateProgram(id: string, updates: Partial<InsertProgram>): Promise<Program>;
  
  // Application operations
  createApplication(application: InsertApplication): Promise<Application>;
  getUserApplications(userId: string): Promise<(Application & { program: Program & { institution: Institution } })[]>;
  updateApplication(id: string, updates: Partial<InsertApplication>): Promise<Application>;
  getApplicationById(id: string): Promise<Application | undefined>;
  
  // Payment operations
  createPayment(payment: InsertPayment): Promise<Payment>;
  getPaymentById(id: string): Promise<Payment | undefined>;
  getUserPayments(userId: string): Promise<Payment[]>;
  updatePayment(id: string, updates: Partial<InsertPayment>): Promise<Payment>;
  
  // Saved programs operations
  saveProgram(savedProgram: InsertSavedProgram): Promise<SavedProgram>;
  unsaveProgram(userId: string, programId: string): Promise<void>;
  getUserSavedPrograms(userId: string): Promise<(SavedProgram & { program: Program & { institution: Institution } })[]>;
  
  // Search history operations
  addSearchHistory(search: InsertSearchHistory): Promise<SearchHistory>;
  getUserSearchHistory(userId: string): Promise<SearchHistory[]>;
  
  // Notification operations
  createNotification(notification: InsertNotification): Promise<Notification>;
  getUserNotifications(userId: string): Promise<Notification[]>;
  markNotificationAsRead(id: string): Promise<void>;
  
  // Service operations (360 Solutions)
  createService(service: InsertService): Promise<Service>;
  getServices(): Promise<Service[]>;
  getServiceById(id: string): Promise<Service | undefined>;
  
  // Service order operations
  createServiceOrder(order: InsertServiceOrder): Promise<ServiceOrder>;
  getUserServiceOrders(userId: string): Promise<(ServiceOrder & { service: Service })[]>;
  updateServiceOrder(id: string, updates: Partial<InsertServiceOrder>): Promise<ServiceOrder>;
}

export class DatabaseStorage implements IStorage {
  // User operations (Required for Replit Auth)
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    // Remove phone field if it exists to avoid database error
    const { phone, ...cleanUserData } = userData as any;
    
    const [user] = await db
      .insert(users)
      .values(cleanUserData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...cleanUserData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // Institution operations
  async createInstitution(institution: InsertInstitution): Promise<Institution> {
    const [created] = await db.insert(institutions).values(institution).returning();
    return created;
  }

  async getInstitutions(): Promise<Institution[]> {
    return await db.select().from(institutions).orderBy(asc(institutions.name));
  }

  async getInstitutionById(id: string): Promise<Institution | undefined> {
    const [institution] = await db.select().from(institutions).where(eq(institutions.id, id));
    return institution;
  }

  async updateInstitution(id: string, updates: Partial<InsertInstitution>): Promise<Institution> {
    const [updated] = await db
      .update(institutions)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(institutions.id, id))
      .returning();
    return updated;
  }

  // Program operations
  async createProgram(program: InsertProgram): Promise<Program> {
    const [created] = await db.insert(programs).values(program).returning();
    return created;
  }

  async getPrograms(): Promise<Program[]> {
    return await db.select().from(programs).where(eq(programs.isActive, true));
  }

  async getProgramById(id: string): Promise<Program | undefined> {
    const [program] = await db.select().from(programs).where(eq(programs.id, id));
    return program;
  }

  async searchPrograms(filters: ProgramSearchParams): Promise<{ programs: (Program & { institution: Institution })[], total: number }> {
    let query = db
      .select({
        ...programs,
        institution: institutions,
      })
      .from(programs)
      .innerJoin(institutions, eq(programs.institutionId, institutions.id))
      .where(eq(programs.isActive, true));

    const conditions = [eq(programs.isActive, true)];

    if (filters.query) {
      conditions.push(
        or(
          ilike(programs.title, `%${filters.query}%`),
          ilike(programs.titleEn, `%${filters.query}%`),
          ilike(programs.titleFa, `%${filters.query}%`),
          ilike(institutions.name, `%${filters.query}%`),
          ilike(institutions.nameEn, `%${filters.query}%`),
          ilike(institutions.nameFa, `%${filters.query}%`)
        )
      );
    }

    if (filters.level && filters.level.length > 0) {
      conditions.push(inArray(programs.level, filters.level));
    }

    if (filters.location && filters.location.length > 0) {
      conditions.push(inArray(institutions.province, filters.location));
    }

    if (filters.field && filters.field.length > 0) {
      conditions.push(inArray(programs.fieldOfStudy, filters.field));
    }

    if (filters.tuitionMin !== undefined) {
      conditions.push(gte(programs.tuitionFee, filters.tuitionMin.toString()));
    }

    if (filters.tuitionMax !== undefined) {
      conditions.push(lte(programs.tuitionFee, filters.tuitionMax.toString()));
    }

    if (filters.duration) {
      if (filters.duration.min !== undefined) {
        conditions.push(gte(programs.duration, filters.duration.min));
      }
      if (filters.duration.max !== undefined) {
        conditions.push(lte(programs.duration, filters.duration.max));
      }
    }

    if (conditions.length > 1) {
      query = query.where(and(...conditions));
    } else if (conditions.length === 1) {
      query = query.where(conditions[0]);
    }

    // Apply sorting
    switch (filters.sort) {
      case 'tuition_asc':
        query = query.orderBy(asc(programs.tuitionFee));
        break;
      case 'tuition_desc':
        query = query.orderBy(desc(programs.tuitionFee));
        break;
      case 'duration_asc':
        query = query.orderBy(asc(programs.duration));
        break;
      case 'duration_desc':
        query = query.orderBy(desc(programs.duration));
        break;
      default:
        query = query.orderBy(desc(programs.createdAt));
    }

    // Get total count
    const [totalResult] = await db
      .select({ count: count() })
      .from(programs)
      .innerJoin(institutions, eq(programs.institutionId, institutions.id))
      .where(conditions.length > 1 ? and(...conditions) : (conditions[0] || sql`true`));

    // Apply pagination
    const offset = (filters.page - 1) * filters.limit;
    const results = await query.limit(filters.limit).offset(offset);

    return {
      programs: results,
      total: totalResult.count,
    };
  }

  async updateProgram(id: string, updates: Partial<InsertProgram>): Promise<Program> {
    const [updated] = await db
      .update(programs)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(programs.id, id))
      .returning();
    return updated;
  }

  // Application operations
  async createApplication(application: InsertApplication): Promise<Application> {
    const [created] = await db.insert(applications).values(application).returning();
    return created;
  }

  async getUserApplications(userId: string): Promise<(Application & { program: Program & { institution: Institution } })[]> {
    return await db
      .select({
        ...applications,
        program: {
          ...programs,
          institution: institutions,
        },
      })
      .from(applications)
      .innerJoin(programs, eq(applications.programId, programs.id))
      .innerJoin(institutions, eq(programs.institutionId, institutions.id))
      .where(eq(applications.userId, userId))
      .orderBy(desc(applications.createdAt));
  }

  async updateApplication(id: string, updates: Partial<InsertApplication>): Promise<Application> {
    const [updated] = await db
      .update(applications)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(applications.id, id))
      .returning();
    return updated;
  }

  async getApplicationById(id: string): Promise<Application | undefined> {
    const [application] = await db.select().from(applications).where(eq(applications.id, id));
    return application;
  }

  // Payment operations
  async createPayment(payment: InsertPayment): Promise<Payment> {
    const [created] = await db.insert(payments).values(payment).returning();
    return created;
  }

  async getPaymentById(id: string): Promise<Payment | undefined> {
    const [payment] = await db.select().from(payments).where(eq(payments.id, id));
    return payment;
  }

  async getUserPayments(userId: string): Promise<Payment[]> {
    return await db
      .select()
      .from(payments)
      .where(eq(payments.userId, userId))
      .orderBy(desc(payments.createdAt));
  }

  async updatePayment(id: string, updates: Partial<InsertPayment>): Promise<Payment> {
    const [updated] = await db
      .update(payments)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(payments.id, id))
      .returning();
    return updated;
  }

  // Saved programs operations
  async saveProgram(savedProgram: InsertSavedProgram): Promise<SavedProgram> {
    const [created] = await db.insert(savedPrograms).values(savedProgram).returning();
    return created;
  }

  async unsaveProgram(userId: string, programId: string): Promise<void> {
    await db
      .delete(savedPrograms)
      .where(
        and(
          eq(savedPrograms.userId, userId),
          eq(savedPrograms.programId, programId)
        )
      );
  }

  async getUserSavedPrograms(userId: string): Promise<(SavedProgram & { program: Program & { institution: Institution } })[]> {
    return await db
      .select({
        ...savedPrograms,
        program: {
          ...programs,
          institution: institutions,
        },
      })
      .from(savedPrograms)
      .innerJoin(programs, eq(savedPrograms.programId, programs.id))
      .innerJoin(institutions, eq(programs.institutionId, institutions.id))
      .where(eq(savedPrograms.userId, userId))
      .orderBy(desc(savedPrograms.createdAt));
  }

  // Search history operations
  async addSearchHistory(search: InsertSearchHistory): Promise<SearchHistory> {
    const [created] = await db.insert(searchHistory).values(search).returning();
    return created;
  }

  async getUserSearchHistory(userId: string): Promise<SearchHistory[]> {
    return await db
      .select()
      .from(searchHistory)
      .where(eq(searchHistory.userId, userId))
      .orderBy(desc(searchHistory.createdAt))
      .limit(50);
  }

  // Notification operations
  async createNotification(notification: InsertNotification): Promise<Notification> {
    const [created] = await db.insert(notifications).values(notification).returning();
    return created;
  }

  async getUserNotifications(userId: string): Promise<Notification[]> {
    return await db
      .select()
      .from(notifications)
      .where(eq(notifications.userId, userId))
      .orderBy(desc(notifications.createdAt));
  }

  async markNotificationAsRead(id: string): Promise<void> {
    await db
      .update(notifications)
      .set({ isRead: true })
      .where(eq(notifications.id, id));
  }

  // Service operations (360 Solutions)
  async createService(service: InsertService): Promise<Service> {
    const [created] = await db.insert(services).values(service).returning();
    return created;
  }

  async getServices(): Promise<Service[]> {
    return await db
      .select()
      .from(services)
      .where(eq(services.isActive, true))
      .orderBy(asc(services.category), asc(services.name));
  }

  async getServiceById(id: string): Promise<Service | undefined> {
    const [service] = await db.select().from(services).where(eq(services.id, id));
    return service;
  }

  // Service order operations
  async createServiceOrder(order: InsertServiceOrder): Promise<ServiceOrder> {
    const [created] = await db.insert(serviceOrders).values(order).returning();
    return created;
  }

  async getUserServiceOrders(userId: string): Promise<(ServiceOrder & { service: Service })[]> {
    return await db
      .select({
        ...serviceOrders,
        service: services,
      })
      .from(serviceOrders)
      .innerJoin(services, eq(serviceOrders.serviceId, services.id))
      .where(eq(serviceOrders.userId, userId))
      .orderBy(desc(serviceOrders.createdAt));
  }

  async updateServiceOrder(id: string, updates: Partial<InsertServiceOrder>): Promise<ServiceOrder> {
    const [updated] = await db
      .update(serviceOrders)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(serviceOrders.id, id))
      .returning();
    return updated;
  }
}

export const storage = new DatabaseStorage();