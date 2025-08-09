import {
  users,
  userProfiles,
  institutions,
  programLevels,
  fieldsOfStudy,
  programs,
  applications,
  savedPrograms,
  searchHistory,
  type User,
  type UpsertUser,
  type UserProfileSelect,
  type UserProfileInsert,
  type Institution,
  type InsertInstitution,
  type ProgramLevel,
  type InsertProgramLevel,
  type FieldOfStudy,
  type InsertFieldOfStudy,
  type Program,
  type InsertProgram,
  type Application,
  type InsertApplication,
  type SavedProgram,
  type InsertSavedProgram,
  type SearchHistory,
  type InsertSearchHistory,
  type SearchFilters,
} from "@shared/schema";
import { db } from "./db";
import { eq, and, like, gte, lte, desc, asc, sql, or, ilike, inArray } from "drizzle-orm";

// Interface for storage operations
export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  
  // User profile operations (for detailed information and payment preferences)
  createUserProfile(profile: UserProfileInsert): Promise<UserProfileSelect>;
  getUserProfile(userId: string): Promise<UserProfileSelect | undefined>;
  updateUserProfile(userId: string, updates: Partial<UserProfileInsert>): Promise<UserProfileSelect>;
  
  // Institution operations
  createInstitution(institution: InsertInstitution): Promise<Institution>;
  getInstitutions(): Promise<Institution[]>;
  getInstitutionById(id: string): Promise<Institution | undefined>;
  updateInstitution(id: string, updates: Partial<InsertInstitution>): Promise<Institution>;
  
  // Program level operations
  createProgramLevel(level: InsertProgramLevel): Promise<ProgramLevel>;
  getProgramLevels(): Promise<ProgramLevel[]>;
  
  // Field of study operations
  createFieldOfStudy(field: InsertFieldOfStudy): Promise<FieldOfStudy>;
  getFieldsOfStudy(): Promise<FieldOfStudy[]>;
  
  // Program operations
  createProgram(program: InsertProgram): Promise<Program>;
  getPrograms(): Promise<Program[]>;
  getProgramById(id: string): Promise<Program | undefined>;
  searchPrograms(filters: SearchFilters): Promise<{ programs: Program[], total: number }>;
  updateProgram(id: string, updates: Partial<InsertProgram>): Promise<Program>;
  
  // Application operations
  createApplication(application: InsertApplication): Promise<Application>;
  getUserApplications(userId: string): Promise<Application[]>;
  updateApplication(id: string, updates: Partial<InsertApplication>): Promise<Application>;
  
  // Saved programs operations
  saveProgram(savedProgram: InsertSavedProgram): Promise<SavedProgram>;
  unsaveProgram(userId: string, programId: string): Promise<void>;
  getUserSavedPrograms(userId: string): Promise<SavedProgram[]>;
  
  // Search history operations
  createSearchHistory(searchHistory: InsertSearchHistory): Promise<SearchHistory>;
  getUserSearchHistory(userId: string): Promise<SearchHistory[]>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // User profile operations
  async createUserProfile(profile: UserProfileInsert): Promise<UserProfileSelect> {
    const [newProfile] = await db.insert(userProfiles).values(profile).returning();
    return newProfile;
  }

  async getUserProfile(userId: string): Promise<UserProfileSelect | undefined> {
    const [profile] = await db.select().from(userProfiles).where(eq(userProfiles.userId, userId));
    return profile;
  }

  async updateUserProfile(userId: string, updates: Partial<UserProfileInsert>): Promise<UserProfileSelect> {
    const [profile] = await db
      .update(userProfiles)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(userProfiles.userId, userId))
      .returning();
    return profile;
  }

  // Institution operations
  async createInstitution(institution: InsertInstitution): Promise<Institution> {
    const [newInstitution] = await db.insert(institutions).values(institution).returning();
    return newInstitution;
  }

  async getInstitutions(): Promise<Institution[]> {
    return await db.select().from(institutions).orderBy(institutions.name);
  }

  async getInstitutionById(id: string): Promise<Institution | undefined> {
    const [institution] = await db.select().from(institutions).where(eq(institutions.id, id));
    return institution;
  }

  async updateInstitution(id: string, updates: Partial<InsertInstitution>): Promise<Institution> {
    const [institution] = await db
      .update(institutions)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(institutions.id, id))
      .returning();
    return institution;
  }

  // Program level operations
  async createProgramLevel(level: InsertProgramLevel): Promise<ProgramLevel> {
    const [newLevel] = await db.insert(programLevels).values(level).returning();
    return newLevel;
  }

  async getProgramLevels(): Promise<ProgramLevel[]> {
    return await db.select().from(programLevels).orderBy(programLevels.order);
  }

  // Field of study operations
  async createFieldOfStudy(field: InsertFieldOfStudy): Promise<FieldOfStudy> {
    const [newField] = await db.insert(fieldsOfStudy).values(field).returning();
    return newField;
  }

  async getFieldsOfStudy(): Promise<FieldOfStudy[]> {
    return await db.select().from(fieldsOfStudy).orderBy(fieldsOfStudy.name);
  }

  // Program operations
  async createProgram(program: InsertProgram): Promise<Program> {
    const [newProgram] = await db.insert(programs).values(program).returning();
    return newProgram;
  }

  async getPrograms(): Promise<Program[]> {
    return await db.select().from(programs).where(eq(programs.isActive, true));
  }

  async getProgramById(id: string): Promise<Program | undefined> {
    const [program] = await db.select().from(programs).where(eq(programs.id, id));
    return program;
  }

  async searchPrograms(filters: SearchFilters): Promise<{ programs: Program[], total: number }> {
    let query = db
      .select({
        id: programs.id,
        name: programs.name,
        nameEn: programs.nameEn,
        nameFa: programs.nameFa,
        institutionId: programs.institutionId,
        programLevelId: programs.programLevelId,
        fieldOfStudyId: programs.fieldOfStudyId,
        duration: programs.duration,
        durationText: programs.durationText,
        durationTextFa: programs.durationTextFa,
        tuitionCAD: programs.tuitionCAD,
        tuitionUSD: programs.tuitionUSD,
        applicationFee: programs.applicationFee,
        currency: programs.currency,
        isOnline: programs.isOnline,
        isPartTime: programs.isPartTime,
        isCoOp: programs.isCoOp,
        hasInternship: programs.hasInternship,
        minimumGPA: programs.minimumGPA,
        englishRequirement: programs.englishRequirement,
        additionalRequirements: programs.additionalRequirements,
        additionalRequirementsFa: programs.additionalRequirementsFa,
        tags: programs.tags,
        successPrediction: programs.successPrediction,
        instantSubmission: programs.instantSubmission,
        instantOffer: programs.instantOffer,
        intakes: programs.intakes,
        description: programs.description,
        descriptionFa: programs.descriptionFa,
        careerProspects: programs.careerProspects,
        careerProspectsFa: programs.careerProspectsFa,
        programUrl: programs.programUrl,
        applyBoardId: programs.applyBoardId,
        isActive: programs.isActive,
        isPublished: programs.isPublished,
        createdAt: programs.createdAt,
        updatedAt: programs.updatedAt,
        institution: {
          id: institutions.id,
          name: institutions.name,
          nameEn: institutions.nameEn,
          nameFa: institutions.nameFa,
          logoUrl: institutions.logoUrl,
          country: institutions.country,
          province: institutions.province,
          city: institutions.city,
          website: institutions.website,
          establishedYear: institutions.establishedYear,
          institutionType: institutions.institutionType,
          ranking: institutions.ranking,
          description: institutions.description,
          descriptionFa: institutions.descriptionFa,
          isPartner: institutions.isPartner,
          createdAt: institutions.createdAt,
          updatedAt: institutions.updatedAt,
        },
        programLevel: {
          id: programLevels.id,
          name: programLevels.name,
          nameEn: programLevels.nameEn,
          nameFa: programLevels.nameFa,
          order: programLevels.order,
        },
        fieldOfStudy: {
          id: fieldsOfStudy.id,
          name: fieldsOfStudy.name,
          nameEn: fieldsOfStudy.nameEn,
          nameFa: fieldsOfStudy.nameFa,
          category: fieldsOfStudy.category,
          categoryFa: fieldsOfStudy.categoryFa,
        }
      })
      .from(programs)
      .leftJoin(institutions, eq(programs.institutionId, institutions.id))
      .leftJoin(programLevels, eq(programs.programLevelId, programLevels.id))
      .leftJoin(fieldsOfStudy, eq(programs.fieldOfStudyId, fieldsOfStudy.id))
      .where(and(
        eq(programs.isActive, true),
        eq(programs.isPublished, true)
      ));

    const conditions = [
      eq(programs.isActive, true),
      eq(programs.isPublished, true)
    ];

    // Apply filters
    if (filters.query) {
      conditions.push(
        or(
          ilike(programs.name, `%${filters.query}%`),
          ilike(programs.nameEn, `%${filters.query}%`),
          ilike(programs.nameFa, `%${filters.query}%`),
          ilike(institutions.name, `%${filters.query}%`),
          ilike(institutions.nameEn, `%${filters.query}%`),
          ilike(institutions.nameFa, `%${filters.query}%`)
        )!
      );
    }

    if (filters.country) {
      conditions.push(eq(institutions.country, filters.country));
    }

    if (filters.province) {
      conditions.push(eq(institutions.province, filters.province));
    }

    if (filters.city) {
      conditions.push(eq(institutions.city, filters.city));
    }

    if (filters.institutionId) {
      conditions.push(eq(programs.institutionId, filters.institutionId));
    }

    if (filters.programLevelId) {
      conditions.push(eq(programs.programLevelId, filters.programLevelId));
    }

    if (filters.fieldOfStudyId) {
      conditions.push(eq(programs.fieldOfStudyId, filters.fieldOfStudyId));
    }

    if (filters.minTuition) {
      conditions.push(gte(programs.tuitionCAD, filters.minTuition.toString()));
    }

    if (filters.maxTuition) {
      conditions.push(lte(programs.tuitionCAD, filters.maxTuition.toString()));
    }

    if (filters.duration) {
      conditions.push(eq(programs.duration, filters.duration));
    }

    if (filters.isOnline !== undefined) {
      conditions.push(eq(programs.isOnline, filters.isOnline));
    }

    if (filters.isPartTime !== undefined) {
      conditions.push(eq(programs.isPartTime, filters.isPartTime));
    }

    if (filters.isCoOp !== undefined) {
      conditions.push(eq(programs.isCoOp, filters.isCoOp));
    }

    if (filters.hasInternship !== undefined) {
      conditions.push(eq(programs.hasInternship, filters.hasInternship));
    }

    if (filters.successPrediction) {
      conditions.push(eq(programs.successPrediction, filters.successPrediction));
    }

    if (filters.instantSubmission !== undefined) {
      conditions.push(eq(programs.instantSubmission, filters.instantSubmission));
    }

    if (filters.instantOffer !== undefined) {
      conditions.push(eq(programs.instantOffer, filters.instantOffer));
    }

    // Apply all conditions
    query = query.where(and(...conditions));

    // Apply sorting
    switch (filters.sortBy) {
      case 'tuition_asc':
        query = query.orderBy(asc(programs.tuitionCAD));
        break;
      case 'tuition_desc':
        query = query.orderBy(desc(programs.tuitionCAD));
        break;
      case 'duration':
        query = query.orderBy(asc(programs.duration));
        break;
      case 'success_prediction':
        query = query.orderBy(
          sql`CASE 
            WHEN ${programs.successPrediction} = 'Very High' THEN 1 
            WHEN ${programs.successPrediction} = 'High' THEN 2 
            WHEN ${programs.successPrediction} = 'Medium' THEN 3 
            WHEN ${programs.successPrediction} = 'Low' THEN 4 
            ELSE 5 
          END`
        );
        break;
      default:
        query = query.orderBy(desc(programs.createdAt));
    }

    // Apply pagination
    const offset = (filters.page - 1) * filters.limit;
    query = query.limit(filters.limit).offset(offset);

    const results = await query;

    // Get total count for pagination
    const countQuery = db
      .select({ count: sql<number>`count(*)` })
      .from(programs)
      .leftJoin(institutions, eq(programs.institutionId, institutions.id))
      .where(and(...conditions));

    const [{ count }] = await countQuery;

    return {
      programs: results as Program[],
      total: count,
    };
  }

  async updateProgram(id: string, updates: Partial<InsertProgram>): Promise<Program> {
    const [program] = await db
      .update(programs)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(programs.id, id))
      .returning();
    return program;
  }

  // Application operations
  async createApplication(application: InsertApplication): Promise<Application> {
    const [newApplication] = await db.insert(applications).values(application).returning();
    return newApplication;
  }

  async getUserApplications(userId: string): Promise<Application[]> {
    return await db.select().from(applications).where(eq(applications.userId, userId));
  }

  async updateApplication(id: string, updates: Partial<InsertApplication>): Promise<Application> {
    const [application] = await db
      .update(applications)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(applications.id, id))
      .returning();
    return application;
  }

  // Saved programs operations
  async saveProgram(savedProgram: InsertSavedProgram): Promise<SavedProgram> {
    const [newSavedProgram] = await db.insert(savedPrograms).values(savedProgram).returning();
    return newSavedProgram;
  }

  async unsaveProgram(userId: string, programId: string): Promise<void> {
    await db.delete(savedPrograms)
      .where(and(
        eq(savedPrograms.userId, userId),
        eq(savedPrograms.programId, programId)
      ));
  }

  async getUserSavedPrograms(userId: string): Promise<SavedProgram[]> {
    return await db.select().from(savedPrograms).where(eq(savedPrograms.userId, userId));
  }

  // Search history operations
  async createSearchHistory(searchHistoryData: InsertSearchHistory): Promise<SearchHistory> {
    const [newSearchHistory] = await db.insert(searchHistory).values(searchHistoryData).returning();
    return newSearchHistory;
  }

  async getUserSearchHistory(userId: string): Promise<SearchHistory[]> {
    return await db.select().from(searchHistory)
      .where(eq(searchHistory.userId, userId))
      .orderBy(desc(searchHistory.createdAt))
      .limit(10);
  }
}

export const storage = new DatabaseStorage();