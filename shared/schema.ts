import { sql } from 'drizzle-orm';
import {
  index,
  jsonb,
  pgTable,
  timestamp,
  varchar,
  integer,
  text,
  boolean,
  decimal,
  date,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Session storage table.
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// User storage table.
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Institutions/Schools table
export const institutions = pgTable("institutions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name", { length: 255 }).notNull(),
  nameEn: varchar("name_en", { length: 255 }).notNull(),
  nameFa: varchar("name_fa", { length: 255 }).notNull(),
  logoUrl: varchar("logo_url"),
  country: varchar("country", { length: 100 }).notNull(),
  province: varchar("province", { length: 100 }),
  city: varchar("city", { length: 100 }).notNull(),
  website: varchar("website"),
  establishedYear: integer("established_year"),
  institutionType: varchar("institution_type", { length: 50 }), // University, College, Institute
  ranking: integer("ranking"),
  description: text("description"),
  descriptionFa: text("description_fa"),
  isPartner: boolean("is_partner").default(false),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Program levels table
export const programLevels = pgTable("program_levels", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name", { length: 100 }).notNull(),
  nameEn: varchar("name_en", { length: 100 }).notNull(),
  nameFa: varchar("name_fa", { length: 100 }).notNull(),
  order: integer("order").default(0),
});

// Fields of study table
export const fieldsOfStudy = pgTable("fields_of_study", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name", { length: 255 }).notNull(),
  nameEn: varchar("name_en", { length: 255 }).notNull(),
  nameFa: varchar("name_fa", { length: 255 }).notNull(),
  category: varchar("category", { length: 100 }),
  categoryFa: varchar("category_fa", { length: 100 }),
});

// Programs table
export const programs = pgTable("programs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name", { length: 500 }).notNull(),
  nameEn: varchar("name_en", { length: 500 }).notNull(),
  nameFa: varchar("name_fa", { length: 500 }).notNull(),
  institutionId: varchar("institution_id").references(() => institutions.id),
  programLevelId: varchar("program_level_id").references(() => programLevels.id),
  fieldOfStudyId: varchar("field_of_study_id").references(() => fieldsOfStudy.id),
  
  // Program details
  duration: integer("duration"), // in months
  durationText: varchar("duration_text", { length: 50 }),
  durationTextFa: varchar("duration_text_fa", { length: 50 }),
  
  // Financial information
  tuitionCAD: decimal("tuition_cad", { precision: 10, scale: 2 }),
  tuitionUSD: decimal("tuition_usd", { precision: 10, scale: 2 }),
  applicationFee: decimal("application_fee", { precision: 10, scale: 2 }),
  currency: varchar("currency", { length: 10 }).default('CAD'),
  
  // Program features
  isOnline: boolean("is_online").default(false),
  isPartTime: boolean("is_part_time").default(false),
  isCoOp: boolean("is_co_op").default(false),
  hasInternship: boolean("has_internship").default(false),
  
  // Admission requirements
  minimumGPA: decimal("minimum_gpa", { precision: 3, scale: 2 }),
  englishRequirement: varchar("english_requirement", { length: 100 }),
  additionalRequirements: text("additional_requirements"),
  additionalRequirementsFa: text("additional_requirements_fa"),
  
  // Program tags
  tags: jsonb("tags"), // Array of strings for tags like "Popular", "Fast Acceptance", etc.
  
  // Success prediction
  successPrediction: varchar("success_prediction", { length: 20 }), // "Very High", "High", "Medium", "Low"
  
  // Application features
  instantSubmission: boolean("instant_submission").default(false),
  instantOffer: boolean("instant_offer").default(false),
  
  // Intake periods
  intakes: jsonb("intakes"), // Array of objects with intake dates and availability
  
  // Program description
  description: text("description"),
  descriptionFa: text("description_fa"),
  
  // Career prospects
  careerProspects: text("career_prospects"),
  careerProspectsFa: text("career_prospects_fa"),
  
  // Program URL and external references
  programUrl: varchar("program_url"),
  applyBoardId: varchar("apply_board_id"),
  
  // Status
  isActive: boolean("is_active").default(true),
  isPublished: boolean("is_published").default(true),
  
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// User applications table
export const applications = pgTable("applications", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  programId: varchar("program_id").references(() => programs.id),
  status: varchar("status", { length: 50 }).default('draft'), // draft, submitted, under_review, accepted, rejected
  applicationData: jsonb("application_data"), // Store form data
  submittedAt: timestamp("submitted_at"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// User saved programs (favorites/wishlist)
export const savedPrograms = pgTable("saved_programs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  programId: varchar("program_id").references(() => programs.id),
  createdAt: timestamp("created_at").defaultNow(),
});

// Search history for analytics
export const searchHistory = pgTable("search_history", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  searchQuery: varchar("search_query", { length: 500 }),
  filters: jsonb("filters"),
  resultsCount: integer("results_count"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Type exports
export type User = typeof users.$inferSelect;
export type UpsertUser = typeof users.$inferInsert;

export type Institution = typeof institutions.$inferSelect;
export type InsertInstitution = typeof institutions.$inferInsert;

export type ProgramLevel = typeof programLevels.$inferSelect;
export type InsertProgramLevel = typeof programLevels.$inferInsert;

export type FieldOfStudy = typeof fieldsOfStudy.$inferSelect;
export type InsertFieldOfStudy = typeof fieldsOfStudy.$inferInsert;

export type Program = typeof programs.$inferSelect;
export type InsertProgram = typeof programs.$inferInsert;

export type Application = typeof applications.$inferSelect;
export type InsertApplication = typeof applications.$inferInsert;

export type SavedProgram = typeof savedPrograms.$inferSelect;
export type InsertSavedProgram = typeof savedPrograms.$inferInsert;

export type SearchHistorySelect = typeof searchHistory.$inferSelect;
export type SearchHistoryInsert = typeof searchHistory.$inferInsert;

// User profiles for detailed user information and payment preferences
export const userProfiles = pgTable("user_profiles", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  
  // Personal Information
  firstName: varchar("first_name").notNull(),
  lastName: varchar("last_name").notNull(),
  middleName: varchar("middle_name"),
  dateOfBirth: date("date_of_birth").notNull(),
  firstLanguage: varchar("first_language").notNull(),
  countryOfCitizenship: varchar("country_of_citizenship").notNull(),
  passportNumber: varchar("passport_number").notNull(),
  passportExpiryDate: date("passport_expiry_date"),
  maritalStatus: varchar("marital_status").notNull(), // single, married, divorced, widowed
  gender: varchar("gender").notNull(), // male, female, other
  
  // Address Information
  address: text("address").notNull(),
  city: varchar("city").notNull(),
  provinceState: varchar("province_state").notNull(),
  country: varchar("country").notNull(),
  postalCode: varchar("postal_code").notNull(),
  phoneNumber: varchar("phone_number").notNull(),
  
  // Payment Preferences (Special for Iranian users)
  paymentMethod: varchar("payment_method").notNull().default("cryptocurrency"), // cryptocurrency, international_bank, cash_payment
  cryptoCurrency: varchar("crypto_currency"), // bitcoin, ethereum, usdt, other
  cryptoWalletAddress: text("crypto_wallet_address"),
  
  // Additional preferences
  preferredLanguage: varchar("preferred_language").default("en"), // en, fa
  isIranianUser: boolean("is_iranian_user").default(false),
  
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const userProfilesRelations = relations(userProfiles, ({ one }) => ({
  user: one(users, {
    fields: [userProfiles.userId],
    references: [users.id],
  }),
}));

export type UserProfileSelect = typeof userProfiles.$inferSelect;
export type UserProfileInsert = typeof userProfiles.$inferInsert;

export type SearchHistory = typeof searchHistory.$inferSelect;
export type InsertSearchHistory = typeof searchHistory.$inferInsert;

// Zod schemas for validation
export const insertUserSchema = createInsertSchema(users).omit({ id: true, createdAt: true, updatedAt: true });
export const insertInstitutionSchema = createInsertSchema(institutions).omit({ id: true, createdAt: true, updatedAt: true });
export const insertProgramSchema = createInsertSchema(programs).omit({ id: true, createdAt: true, updatedAt: true });
export const insertApplicationSchema = createInsertSchema(applications).omit({ id: true, createdAt: true, updatedAt: true });
export const insertSavedProgramSchema = createInsertSchema(savedPrograms).omit({ id: true, createdAt: true });

// Search filters schema
export const searchFiltersSchema = z.object({
  query: z.string().optional(),
  country: z.string().optional(),
  province: z.string().optional(),
  city: z.string().optional(),
  institutionId: z.string().optional(),
  programLevelId: z.string().optional(),
  fieldOfStudyId: z.string().optional(),
  minTuition: z.number().optional(),
  maxTuition: z.number().optional(),
  duration: z.number().optional(),
  isOnline: z.boolean().optional(),
  isPartTime: z.boolean().optional(),
  isCoOp: z.boolean().optional(),
  hasInternship: z.boolean().optional(),
  successPrediction: z.enum(['Very High', 'High', 'Medium', 'Low']).optional(),
  instantSubmission: z.boolean().optional(),
  instantOffer: z.boolean().optional(),
  tags: z.array(z.string()).optional(),
  intakes: z.array(z.string()).optional(),
  sortBy: z.enum(['relevance', 'tuition_asc', 'tuition_desc', 'duration', 'success_prediction']).default('relevance'),
  page: z.number().default(1),
  limit: z.number().default(12),
});

export type SearchFilters = z.infer<typeof searchFiltersSchema>;