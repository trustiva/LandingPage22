import { sql } from 'drizzle-orm';
import {
  index,
  jsonb,
  pgTable,
  timestamp,
  varchar,
  text,
  integer,
  boolean,
  decimal,
  pgEnum,
} from "drizzle-orm/pg-core";
import { createInsertSchema } from 'drizzle-zod';
import { z } from 'zod';

// Enums
export const applicationStatusEnum = pgEnum('application_status', [
  'draft', 'submitted', 'under_review', 'pending_payment', 'paid', 
  'accepted', 'rejected', 'waitlisted', 'completed'
]);

export const paymentStatusEnum = pgEnum('payment_status', [
  'pending', 'processing', 'completed', 'failed', 'refunded'
]);

export const paymentMethodEnum = pgEnum('payment_method', [
  'credit_card', 'bitcoin', 'ethereum', 'usdt', 'bank_transfer'
]);

export const programLevelEnum = pgEnum('program_level', [
  'certificate', 'diploma', 'bachelors', 'masters', 'phd', 'postdoc'
]);

export const citizenshipEnum = pgEnum('citizenship', [
  'iranian', 'canadian', 'american', 'british', 'other'
]);

// Session storage table (Required for Replit Auth)
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// Users table (Required for Replit Auth)
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  phone: varchar("phone"),
  citizenship: citizenshipEnum("citizenship").default('other'),
  preferredLanguage: varchar("preferred_language", { length: 2 }).default('en'),
  stripeCustomerId: varchar("stripe_customer_id"),
  cryptoWalletAddress: varchar("crypto_wallet_address"),
  isVerified: boolean("is_verified").default(false),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Institutions table
export const institutions = pgTable("institutions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name", { length: 255 }).notNull(),
  nameEn: varchar("name_en", { length: 255 }).notNull(),
  nameFa: varchar("name_fa", { length: 255 }),
  location: varchar("location", { length: 255 }).notNull(),
  province: varchar("province", { length: 100 }).notNull(),
  country: varchar("country", { length: 100 }).default('Canada'),
  website: varchar("website"),
  logoUrl: varchar("logo_url"),
  description: text("description"),
  descriptionFa: text("description_fa"),
  establishedYear: integer("established_year"),
  ranking: integer("ranking"),
  isPartner: boolean("is_partner").default(false),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
}, (table) => [
  index("idx_institutions_country").on(table.country),
  index("idx_institutions_province").on(table.province),
]);

// Programs table
export const programs = pgTable("programs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  institutionId: varchar("institution_id").references(() => institutions.id).notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  titleEn: varchar("title_en", { length: 255 }).notNull(),
  titleFa: varchar("title_fa", { length: 255 }),
  level: programLevelEnum("level").notNull(),
  duration: integer("duration"), // in months
  tuitionFee: decimal("tuition_fee", { precision: 10, scale: 2 }),
  applicationFee: decimal("application_fee", { precision: 10, scale: 2 }),
  currency: varchar("currency", { length: 3 }).default('CAD'),
  description: text("description"),
  descriptionFa: text("description_fa"),
  requirements: jsonb("requirements"),
  requirementsFa: jsonb("requirements_fa"),
  intakeMonths: jsonb("intake_months"), // Array of months [1, 5, 9]
  fieldOfStudy: varchar("field_of_study", { length: 100 }),
  isActive: boolean("is_active").default(true),
  applicationDeadline: timestamp("application_deadline"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
}, (table) => [
  index("idx_programs_institution").on(table.institutionId),
  index("idx_programs_level").on(table.level),
  index("idx_programs_field").on(table.fieldOfStudy),
]);

// Applications table
export const applications = pgTable("applications", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  programId: varchar("program_id").references(() => programs.id).notNull(),
  status: applicationStatusEnum("status").default('draft'),
  paymentStatus: paymentStatusEnum("payment_status").default('pending'),
  applicationData: jsonb("application_data"),
  documents: jsonb("documents"), // Array of document URLs
  submittedAt: timestamp("submitted_at"),
  reviewedAt: timestamp("reviewed_at"),
  decisionAt: timestamp("decision_at"),
  notes: text("notes"),
  reviewerNotes: text("reviewer_notes"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
}, (table) => [
  index("idx_applications_user").on(table.userId),
  index("idx_applications_status").on(table.status),
  index("idx_applications_payment").on(table.paymentStatus),
]);

// Payments table
export const payments = pgTable("payments", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  applicationId: varchar("application_id").references(() => applications.id),
  amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
  currency: varchar("currency", { length: 10 }).default('CAD'),
  method: paymentMethodEnum("method").notNull(),
  status: paymentStatusEnum("status").default('pending'),
  stripePaymentIntentId: varchar("stripe_payment_intent_id"),
  cryptoTransactionHash: varchar("crypto_transaction_hash"),
  cryptoAddress: varchar("crypto_address"),
  cryptoCurrency: varchar("crypto_currency"),
  exchangeRate: decimal("exchange_rate", { precision: 15, scale: 8 }),
  processedAt: timestamp("processed_at"),
  failureReason: text("failure_reason"),
  metadata: jsonb("metadata"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
}, (table) => [
  index("idx_payments_user").on(table.userId),
  index("idx_payments_status").on(table.status),
  index("idx_payments_method").on(table.method),
]);

// Saved Programs table
export const savedPrograms = pgTable("saved_programs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  programId: varchar("program_id").references(() => programs.id).notNull(),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
}, (table) => [
  index("idx_saved_programs_user").on(table.userId),
]);

// Search History table
export const searchHistory = pgTable("search_history", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  searchTerm: varchar("search_term", { length: 255 }),
  filters: jsonb("filters"),
  resultCount: integer("result_count"),
  createdAt: timestamp("created_at").defaultNow(),
}, (table) => [
  index("idx_search_history_user").on(table.userId),
]);

// Notifications table
export const notifications = pgTable("notifications", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  titleFa: varchar("title_fa", { length: 255 }),
  message: text("message").notNull(),
  messageFa: text("message_fa"),
  type: varchar("type", { length: 50 }).notNull(), // email, sms, push, system
  isRead: boolean("is_read").default(false),
  sentAt: timestamp("sent_at"),
  createdAt: timestamp("created_at").defaultNow(),
}, (table) => [
  index("idx_notifications_user").on(table.userId),
  index("idx_notifications_unread").on(table.isRead),
]);

// Services table (for 360 Solutions)
export const services = pgTable("services", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name", { length: 255 }).notNull(),
  nameEn: varchar("name_en", { length: 255 }).notNull(),
  nameFa: varchar("name_fa", { length: 255 }),
  description: text("description"),
  descriptionFa: text("description_fa"),
  price: decimal("price", { precision: 10, scale: 2 }),
  currency: varchar("currency", { length: 3 }).default('CAD'),
  category: varchar("category", { length: 100 }), // visa, test, housing, etc.
  isActive: boolean("is_active").default(true),
  metadata: jsonb("metadata"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Service Orders table
export const serviceOrders = pgTable("service_orders", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  serviceId: varchar("service_id").references(() => services.id).notNull(),
  status: varchar("status", { length: 50 }).default('pending'),
  paymentStatus: paymentStatusEnum("payment_status").default('pending'),
  orderData: jsonb("order_data"),
  totalAmount: decimal("total_amount", { precision: 10, scale: 2 }).notNull(),
  currency: varchar("currency", { length: 3 }).default('CAD'),
  completedAt: timestamp("completed_at"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
}, (table) => [
  index("idx_service_orders_user").on(table.userId),
  index("idx_service_orders_status").on(table.status),
]);

// Type exports
export type UpsertUser = typeof users.$inferInsert;
export type User = typeof users.$inferSelect;
export type Institution = typeof institutions.$inferSelect;
export type InsertInstitution = typeof institutions.$inferInsert;
export type Program = typeof programs.$inferSelect;
export type InsertProgram = typeof programs.$inferInsert;
export type Application = typeof applications.$inferSelect;
export type InsertApplication = typeof applications.$inferInsert;
export type Payment = typeof payments.$inferSelect;
export type InsertPayment = typeof payments.$inferInsert;
export type SavedProgram = typeof savedPrograms.$inferSelect;
export type InsertSavedProgram = typeof savedPrograms.$inferInsert;
export type SearchHistory = typeof searchHistory.$inferSelect;
export type InsertSearchHistory = typeof searchHistory.$inferInsert;
export type Notification = typeof notifications.$inferSelect;
export type InsertNotification = typeof notifications.$inferInsert;
export type Service = typeof services.$inferSelect;
export type InsertService = typeof services.$inferInsert;
export type ServiceOrder = typeof serviceOrders.$inferSelect;
export type InsertServiceOrder = typeof serviceOrders.$inferInsert;

// Zod schemas
export const insertUserSchema = createInsertSchema(users);
export const insertInstitutionSchema = createInsertSchema(institutions);
export const insertProgramSchema = createInsertSchema(programs);
export const insertApplicationSchema = createInsertSchema(applications);
export const insertPaymentSchema = createInsertSchema(payments);
export const insertSavedProgramSchema = createInsertSchema(savedPrograms);
export const insertNotificationSchema = createInsertSchema(notifications);
export const insertServiceSchema = createInsertSchema(services);
export const insertServiceOrderSchema = createInsertSchema(serviceOrders);

// Search schemas
export const programSearchSchema = z.object({
  query: z.string().optional(),
  level: z.array(z.string()).optional(),
  location: z.array(z.string()).optional(),
  tuitionMin: z.number().optional(),
  tuitionMax: z.number().optional(),
  field: z.array(z.string()).optional(),
  intake: z.array(z.number()).optional(),
  duration: z.object({
    min: z.number().optional(),
    max: z.number().optional(),
  }).optional(),
  page: z.number().default(1),
  limit: z.number().default(20),
  sort: z.enum(['relevance', 'tuition_asc', 'tuition_desc', 'duration_asc', 'duration_desc']).default('relevance'),
});

export type ProgramSearchParams = z.infer<typeof programSearchSchema>;