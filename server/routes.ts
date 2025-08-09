import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { searchFiltersSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Program search endpoint
  app.get('/api/programs/search', async (req, res) => {
    try {
      const filters = searchFiltersSchema.parse({
        query: req.query.query,
        country: req.query.country,
        province: req.query.province,
        city: req.query.city,
        institutionId: req.query.institutionId,
        programLevelId: req.query.programLevelId,
        fieldOfStudyId: req.query.fieldOfStudyId,
        minTuition: req.query.minTuition ? Number(req.query.minTuition) : undefined,
        maxTuition: req.query.maxTuition ? Number(req.query.maxTuition) : undefined,
        duration: req.query.duration ? Number(req.query.duration) : undefined,
        isOnline: req.query.isOnline === 'true',
        isPartTime: req.query.isPartTime === 'true',
        isCoOp: req.query.isCoOp === 'true',
        hasInternship: req.query.hasInternship === 'true',
        successPrediction: req.query.successPrediction as any,
        instantSubmission: req.query.instantSubmission === 'true',
        instantOffer: req.query.instantOffer === 'true',
        tags: req.query.tags ? (Array.isArray(req.query.tags) ? req.query.tags as string[] : [req.query.tags as string]) : undefined,
        intakes: req.query.intakes ? (Array.isArray(req.query.intakes) ? req.query.intakes as string[] : [req.query.intakes as string]) : undefined,
        sortBy: req.query.sortBy as any || 'relevance',
        page: req.query.page ? Number(req.query.page) : 1,
        limit: req.query.limit ? Number(req.query.limit) : 12,
      });

      const result = await storage.searchPrograms(filters);
      
      res.json({
        programs: result.programs,
        total: result.total,
        page: filters.page,
        limit: filters.limit,
        totalPages: Math.ceil(result.total / filters.limit),
      });
    } catch (error) {
      console.error("Error searching programs:", error);
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid search parameters", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to search programs" });
      }
    }
  });

  // Get all institutions
  app.get('/api/institutions', async (req, res) => {
    try {
      const institutions = await storage.getInstitutions();
      res.json(institutions);
    } catch (error) {
      console.error("Error fetching institutions:", error);
      res.status(500).json({ message: "Failed to fetch institutions" });
    }
  });

  // Get all program levels
  app.get('/api/program-levels', async (req, res) => {
    try {
      const levels = await storage.getProgramLevels();
      res.json(levels);
    } catch (error) {
      console.error("Error fetching program levels:", error);
      res.status(500).json({ message: "Failed to fetch program levels" });
    }
  });

  // Get all fields of study
  app.get('/api/fields-of-study', async (req, res) => {
    try {
      const fields = await storage.getFieldsOfStudy();
      res.json(fields);
    } catch (error) {
      console.error("Error fetching fields of study:", error);
      res.status(500).json({ message: "Failed to fetch fields of study" });
    }
  });

  // Get program by ID
  app.get('/api/programs/:id', async (req, res) => {
    try {
      const program = await storage.getProgramById(req.params.id);
      if (!program) {
        res.status(404).json({ message: "Program not found" });
        return;
      }
      res.json(program);
    } catch (error) {
      console.error("Error fetching program:", error);
      res.status(500).json({ message: "Failed to fetch program" });
    }
  });

  // Create application
  app.post('/api/applications', async (req, res) => {
    try {
      const application = await storage.createApplication(req.body);
      res.status(201).json(application);
    } catch (error) {
      console.error("Error creating application:", error);
      res.status(500).json({ message: "Failed to create application" });
    }
  });

  // Get user applications (requires authentication in real app)
  app.get('/api/applications/:userId', async (req, res) => {
    try {
      const applications = await storage.getUserApplications(req.params.userId);
      res.json(applications);
    } catch (error) {
      console.error("Error fetching user applications:", error);
      res.status(500).json({ message: "Failed to fetch applications" });
    }
  });

  // Save program to favorites
  app.post('/api/saved-programs', async (req, res) => {
    try {
      const savedProgram = await storage.saveProgram(req.body);
      res.status(201).json(savedProgram);
    } catch (error) {
      console.error("Error saving program:", error);
      res.status(500).json({ message: "Failed to save program" });
    }
  });

  // Remove program from favorites
  app.delete('/api/saved-programs/:userId/:programId', async (req, res) => {
    try {
      await storage.unsaveProgram(req.params.userId, req.params.programId);
      res.status(204).send();
    } catch (error) {
      console.error("Error removing saved program:", error);
      res.status(500).json({ message: "Failed to remove saved program" });
    }
  });

  // Get user saved programs
  app.get('/api/saved-programs/:userId', async (req, res) => {
    try {
      const savedPrograms = await storage.getUserSavedPrograms(req.params.userId);
      res.json(savedPrograms);
    } catch (error) {
      console.error("Error fetching saved programs:", error);
      res.status(500).json({ message: "Failed to fetch saved programs" });
    }
  });

  // Create search history entry
  app.post('/api/search-history', async (req, res) => {
    try {
      const searchHistory = await storage.createSearchHistory(req.body);
      res.status(201).json(searchHistory);
    } catch (error) {
      console.error("Error creating search history:", error);
      res.status(500).json({ message: "Failed to create search history" });
    }
  });

  // Get user search history
  app.get('/api/search-history/:userId', async (req, res) => {
    try {
      const searchHistory = await storage.getUserSearchHistory(req.params.userId);
      res.json(searchHistory);
    } catch (error) {
      console.error("Error fetching search history:", error);
      res.status(500).json({ message: "Failed to fetch search history" });
    }
  });

  // User profile routes (with cryptocurrency payment support for Iranian users)
  app.post("/api/user-profile", async (req, res) => {
    try {
      const profileData = req.body;
      
      // Detect Iranian users and auto-set cryptocurrency as preferred payment method
      if (profileData.countryOfCitizenship === 'Iran' || profileData.country === 'Iran') {
        profileData.isIranianUser = true;
        if (!profileData.paymentMethod) {
          profileData.paymentMethod = 'cryptocurrency';
        }
      }
      
      const profile = await storage.createUserProfile(profileData);
      res.json(profile);
    } catch (error) {
      console.error("Error creating user profile:", error);
      res.status(500).json({ message: "Failed to create user profile" });
    }
  });

  app.get("/api/user-profile/:userId", async (req, res) => {
    try {
      const { userId } = req.params;
      const profile = await storage.getUserProfile(userId);
      if (!profile) {
        return res.status(404).json({ message: "User profile not found" });
      }
      res.json(profile);
    } catch (error) {
      console.error("Error fetching user profile:", error);
      res.status(500).json({ message: "Failed to fetch user profile" });
    }
  });

  app.put("/api/user-profile/:userId", async (req, res) => {
    try {
      const { userId } = req.params;
      const updates = req.body;
      
      // Auto-detect Iranian users and suggest cryptocurrency payment
      if (updates.countryOfCitizenship === 'Iran' || updates.country === 'Iran') {
        updates.isIranianUser = true;
      } else if (updates.countryOfCitizenship || updates.country) {
        updates.isIranianUser = false;
      }
      
      const profile = await storage.updateUserProfile(userId, updates);
      res.json(profile);
    } catch (error) {
      console.error("Error updating user profile:", error);
      res.status(500).json({ message: "Failed to update user profile" });
    }
  });

  // Cryptocurrency payment and purchase routes
  app.get("/api/account-balances/:userId", async (req, res) => {
    try {
      const { userId } = req.params;
      const balances = await storage.getUserAccountBalances(userId);
      res.json(balances);
    } catch (error) {
      console.error("Error fetching account balances:", error);
      res.status(500).json({ message: "Failed to fetch account balances" });
    }
  });

  app.get("/api/purchase-history/:userId", async (req, res) => {
    try {
      const { userId } = req.params;
      const { fromDate, toDate, minAmount, maxAmount, page = 1, limit = 50 } = req.query;
      
      const purchaseHistory = await storage.getUserPurchaseHistory(userId, {
        fromDate: fromDate as string,
        toDate: toDate as string,
        minAmount: minAmount ? parseFloat(minAmount as string) : undefined,
        maxAmount: maxAmount ? parseFloat(maxAmount as string) : undefined,
        page: parseInt(page as string),
        limit: parseInt(limit as string)
      });
      
      res.json(purchaseHistory);
    } catch (error) {
      console.error("Error fetching purchase history:", error);
      res.status(500).json({ message: "Failed to fetch purchase history" });
    }
  });

  app.post("/api/cryptocurrency-payment", async (req, res) => {
    try {
      const paymentData = req.body;
      
      // Auto-detect Iranian users for cryptocurrency payment processing
      if (paymentData.countryOfCitizenship === 'Iran' || paymentData.isIranianUser) {
        paymentData.preferredPaymentMethod = 'cryptocurrency';
        paymentData.bypassTraditionalBanking = true;
      }
      
      const paymentResult = await storage.processCryptocurrencyPayment(paymentData);
      res.json(paymentResult);
    } catch (error) {
      console.error("Error processing cryptocurrency payment:", error);
      res.status(500).json({ message: "Failed to process cryptocurrency payment" });
    }
  });

  app.get("/api/crypto-wallet-address/:cryptoType", async (req, res) => {
    try {
      const { cryptoType } = req.params;
      const { amount, orderId } = req.query;
      
      // Generate or retrieve wallet address for Iranian users
      const walletInfo = await storage.generateCryptoWalletAddress(
        cryptoType as 'bitcoin' | 'ethereum' | 'usdt',
        {
          amount: parseFloat(amount as string),
          orderId: orderId as string,
          isIranianPayment: true
        }
      );
      
      res.json(walletInfo);
    } catch (error) {
      console.error("Error generating crypto wallet address:", error);
      res.status(500).json({ message: "Failed to generate wallet address" });
    }
  });

  // 360 Solutions service routes
  app.get("/api/solutions/services", async (req, res) => {
    try {
      const { category, destination, search } = req.query;
      
      // Mock comprehensive services data for Iranian users
      const services = [
        {
          id: '1',
          name: 'Pearson Test of English',
          nameFa: 'آزمون انگلیسی پیرسون',
          category: 'Tests',
          categoryFa: 'آزمون‌ها',
          iranianFriendly: true,
          supportsCrypto: false,
          rating: 4.8,
          price: 'From $250',
          priceFa: 'از ۲۵۰ دلار'
        },
        {
          id: '6',
          name: 'Cryptocurrency Payment Hub',
          nameFa: 'مرکز پرداخت ارز دیجیتال',
          category: 'Financial Services',
          categoryFa: 'خدمات مالی',
          iranianFriendly: true,
          supportsCrypto: true,
          rating: 4.9,
          price: 'Low transaction fees',
          priceFa: 'کارمزد کم تراکنش'
        }
      ];
      
      let filteredServices = services;
      
      if (category && category !== 'all') {
        filteredServices = filteredServices.filter(s => s.category === category);
      }
      
      if (destination === 'Iran') {
        filteredServices = filteredServices.filter(s => s.iranianFriendly);
      }
      
      if (search) {
        const searchLower = search.toString().toLowerCase();
        filteredServices = filteredServices.filter(s => 
          s.name.toLowerCase().includes(searchLower) ||
          s.nameFa.includes(search.toString()) ||
          s.category.toLowerCase().includes(searchLower)
        );
      }
      
      res.json(filteredServices);
    } catch (error) {
      console.error("Error fetching 360 solutions services:", error);
      res.status(500).json({ message: "Failed to fetch services" });
    }
  });

  app.post("/api/solutions/request-service", async (req, res) => {
    try {
      const { serviceId, userInfo, isIranianUser } = req.body;
      
      // Process service request with Iranian user considerations
      const serviceRequest = {
        id: Date.now().toString(),
        serviceId,
        userInfo,
        isIranianUser,
        preferCryptocurrencyPayment: isIranianUser,
        status: 'pending',
        createdAt: new Date().toISOString()
      };
      
      // Store service request (would be in database in real app)
      await storage.createServiceRequest(serviceRequest);
      
      res.json({ 
        success: true, 
        requestId: serviceRequest.id,
        message: isIranianUser ? 
          'Service request created with cryptocurrency payment options available' :
          'Service request created successfully'
      });
    } catch (error) {
      console.error("Error processing service request:", error);
      res.status(500).json({ message: "Failed to process service request" });
    }
  });

  // Seed database with sample data
  app.post('/api/seed-database', async (req, res) => {
    try {
      // Create program levels
      const programLevels = await Promise.all([
        storage.createProgramLevel({
          name: 'Postgraduate Certificate',
          nameEn: 'Postgraduate Certificate',
          nameFa: 'گواهی فوق‌لیسانس',
          order: 1,
        }),
        storage.createProgramLevel({
          name: 'Postgraduate Diploma',
          nameEn: 'Postgraduate Diploma',
          nameFa: 'دیپلم فوق‌لیسانس',
          order: 2,
        }),
        storage.createProgramLevel({
          name: '2-Year Undergraduate Diploma',
          nameEn: '2-Year Undergraduate Diploma',
          nameFa: 'دیپلم کارشناسی دو ساله',
          order: 3,
        }),
        storage.createProgramLevel({
          name: '4-Year Bachelor\'s Degree',
          nameEn: '4-Year Bachelor\'s Degree',
          nameFa: 'مدرک کارشناسی چهار ساله',
          order: 4,
        }),
      ]);

      // Create fields of study
      const fieldsOfStudy = await Promise.all([
        storage.createFieldOfStudy({
          name: 'Information Technology',
          nameEn: 'Information Technology',
          nameFa: 'فناوری اطلاعات',
          category: 'Technology',
          categoryFa: 'فناوری',
        }),
        storage.createFieldOfStudy({
          name: 'Business Management',
          nameEn: 'Business Management',
          nameFa: 'مدیریت بازرگانی',
          category: 'Business',
          categoryFa: 'تجارت',
        }),
        storage.createFieldOfStudy({
          name: 'Arts',
          nameEn: 'Arts',
          nameFa: 'هنر',
          category: 'Liberal Arts',
          categoryFa: 'هنرهای آزاد',
        }),
        storage.createFieldOfStudy({
          name: 'Computer Science',
          nameEn: 'Computer Science',
          nameFa: 'علوم کامپیوتر',
          category: 'Technology',
          categoryFa: 'فناوری',
        }),
        storage.createFieldOfStudy({
          name: 'Law Enforcement',
          nameEn: 'Law Enforcement',
          nameFa: 'اجرای قانون',
          category: 'Law & Public Safety',
          categoryFa: 'قانون و ایمنی عمومی',
        }),
      ]);

      // Create institutions
      const institutions = await Promise.all([
        storage.createInstitution({
          name: 'St. Clair College',
          nameEn: 'St. Clair College',
          nameFa: 'کالج سنت کلر',
          logoUrl: 'https://photos.applyboard.com/schools/000/001/079/logos/small/SCC_Logo.png',
          country: 'Canada',
          province: 'Ontario',
          city: 'Windsor',
          website: 'https://www.stclaircollege.ca/',
          establishedYear: 1967,
          institutionType: 'College',
          ranking: 150,
          description: 'St. Clair College offers a wide range of diploma and certificate programs with a focus on hands-on learning.',
          descriptionFa: 'کالج سنت کلر طیف گسترده‌ای از برنامه‌های دیپلم و گواهی با تمرکز بر یادگیری عملی ارائه می‌دهد.',
          isPartner: true,
        }),
        storage.createInstitution({
          name: 'Alexander College',
          nameEn: 'Alexander College',
          nameFa: 'کالج الکساندر',
          logoUrl: 'https://photos.applyboard.com/schools/000/000/030/logos/small/Alexander-College-Logo-Sept2020.png',
          country: 'Canada',
          province: 'British Columbia',
          city: 'Vancouver',
          website: 'https://www.alexandercollege.ca/',
          establishedYear: 2006,
          institutionType: 'College',
          ranking: 200,
          description: 'Alexander College provides university transfer and career programs in a supportive environment.',
          descriptionFa: 'کالج الکساندر برنامه‌های انتقال دانشگاهی و شغلی را در محیطی حمایتی ارائه می‌دهد.',
          isPartner: true,
        }),
        storage.createInstitution({
          name: 'Algoma University',
          nameEn: 'Algoma University',
          nameFa: 'دانشگاه آلگوما',
          logoUrl: 'https://photos.applyboard.com/schools/000/000/148/logos/small/algoma.png',
          country: 'Canada',
          province: 'Ontario',
          city: 'Brampton',
          website: 'https://algomau.ca/',
          establishedYear: 1965,
          institutionType: 'University',
          ranking: 180,
          description: 'Algoma University offers undergraduate and graduate programs with small class sizes and personalized attention.',
          descriptionFa: 'دانشگاه آلگوما برنامه‌های کارشناسی و فوق‌لیسانس با کلاس‌های کوچک و توجه شخصی ارائه می‌دهد.',
          isPartner: true,
        }),
        storage.createInstitution({
          name: 'Justice Institute of British Columbia',
          nameEn: 'Justice Institute of British Columbia',
          nameFa: 'موسسه عدالت بریتیش کلمبیا',
          logoUrl: 'https://photos.applyboard.com/schools/000/001/430/logos/small/logo_template_(2)_(1).png',
          country: 'Canada',
          province: 'British Columbia',
          city: 'New Westminster',
          website: 'https://www.jibc.ca/',
          establishedYear: 1978,
          institutionType: 'Institute',
          ranking: 120,
          description: 'JIBC specializes in public safety, justice, and health programs.',
          descriptionFa: 'JIBC در برنامه‌های ایمنی عمومی، عدالت و بهداشت تخصص دارد.',
          isPartner: true,
        }),
      ]);

      // Create sample programs
      const programs = await Promise.all([
        storage.createProgram({
          name: 'Graduate Certificate - International Business Management - Logistics System',
          nameEn: 'Graduate Certificate - International Business Management - Logistics System',
          nameFa: 'گواهی فوق‌لیسانس - مدیریت بازرگانی بین‌المللی - سیستم لجستیک',
          institutionId: institutions[0].id,
          programLevelId: programLevels[0].id,
          fieldOfStudyId: fieldsOfStudy[1].id,
          duration: 24,
          durationText: '24 months',
          durationTextFa: '۲۴ ماه',
          tuitionCAD: '13640.00',
          applicationFee: '125.00',
          currency: 'CAD',
          isOnline: false,
          isPartTime: false,
          isCoOp: false,
          hasInternship: true,
          minimumGPA: '2.75',
          englishRequirement: 'IELTS 6.5',
          additionalRequirements: 'Bachelor\'s degree in related field',
          additionalRequirementsFa: 'مدرک کارشناسی در رشته مرتبط',
          tags: JSON.stringify(['Popular', 'Fast Acceptance']),
          successPrediction: 'Very High',
          instantSubmission: true,
          instantOffer: false,
          intakes: JSON.stringify([
            { term: 'Sep 2026', available: true, deadline: '2026-07-15' },
            { term: 'Jan 2027', available: true, deadline: '2026-11-15' },
            { term: 'May 2027', available: true, deadline: '2027-03-15' }
          ]),
          description: 'This program provides students with the knowledge and skills required for careers in international business and logistics.',
          descriptionFa: 'این برنامه دانشجویان را با دانش و مهارت‌های مورد نیاز برای مشاغل در تجارت بین‌المللی و لجستیک آشنا می‌کند.',
          careerProspects: 'Graduates can work as logistics coordinators, supply chain analysts, and international trade specialists.',
          careerProspectsFa: 'فارغ‌التحصیلان می‌توانند به عنوان هماهنگ‌کننده لجستیک، تحلیلگر زنجیره تأمین و متخصص تجارت بین‌المللی کار کنند.',
          programUrl: 'https://www.stclaircollege.ca/programs/graduate-certificate-international-business-management-logistics',
          isActive: true,
          isPublished: true,
        }),
        storage.createProgram({
          name: 'Graduate Certificate - Information Technology',
          nameEn: 'Graduate Certificate - Information Technology',
          nameFa: 'گواهی فوق‌لیسانس - فناوری اطلاعات',
          institutionId: institutions[2].id,
          programLevelId: programLevels[0].id,
          fieldOfStudyId: fieldsOfStudy[0].id,
          duration: 12,
          durationText: '12 months',
          durationTextFa: '۱۲ ماه',
          tuitionCAD: '20000.00',
          applicationFee: '125.00',
          currency: 'CAD',
          isOnline: false,
          isPartTime: false,
          isCoOp: false,
          hasInternship: false,
          minimumGPA: '3.00',
          englishRequirement: 'IELTS 6.5',
          additionalRequirements: 'Bachelor\'s degree in related field or equivalent work experience',
          additionalRequirementsFa: 'مدرک کارشناسی در رشته مرتبط یا تجربه کاری معادل',
          tags: JSON.stringify(['Prime', 'Popular']),
          successPrediction: 'High',
          instantSubmission: true,
          instantOffer: false,
          intakes: JSON.stringify([
            { term: 'Sep 2025', available: true, deadline: '2025-07-15' },
            { term: 'Jan 2026', available: true, deadline: '2025-11-15' },
            { term: 'May 2026', available: true, deadline: '2026-03-15' }
          ]),
          description: 'This program provides advanced knowledge in information technology and prepares students for leadership roles.',
          descriptionFa: 'این برنامه دانش پیشرفته در فناوری اطلاعات ارائه می‌دهد و دانشجویان را برای نقش‌های رهبری آماده می‌کند.',
          careerProspects: 'Graduates can work as IT managers, systems analysts, and technology consultants.',
          careerProspectsFa: 'فارغ‌التحصیلان می‌توانند به عنوان مدیر فناوری اطلاعات، تحلیلگر سیستم و مشاور فناوری کار کنند.',
          programUrl: 'https://algomau.ca/graduate-certificate-information-technology',
          isActive: true,
          isPublished: true,
        }),
        storage.createProgram({
          name: 'Associate of Arts',
          nameEn: 'Associate of Arts',
          nameFa: 'کاردانی هنر',
          institutionId: institutions[1].id,
          programLevelId: programLevels[2].id,
          fieldOfStudyId: fieldsOfStudy[2].id,
          duration: 24,
          durationText: '24 months',
          durationTextFa: '۲۴ ماه',
          tuitionCAD: '18300.00',
          applicationFee: '200.00',
          currency: 'CAD',
          isOnline: false,
          isPartTime: false,
          isCoOp: false,
          hasInternship: false,
          minimumGPA: '2.50',
          englishRequirement: 'IELTS 6.0',
          additionalRequirements: 'High school diploma or equivalent',
          additionalRequirementsFa: 'دیپلم دبیرستان یا معادل آن',
          tags: JSON.stringify(['Popular']),
          successPrediction: 'High',
          instantSubmission: false,
          instantOffer: false,
          intakes: JSON.stringify([
            { term: 'Sep 2025', available: true, deadline: '2025-07-15' },
            { term: 'Jan 2026', available: true, deadline: '2025-11-15' },
            { term: 'May 2026', available: true, deadline: '2026-03-15' }
          ]),
          description: 'This program provides a foundation in liberal arts and prepares students for university transfer.',
          descriptionFa: 'این برنامه پایه‌ای در هنرهای آزاد فراهم می‌کند و دانشجویان را برای انتقال به دانشگاه آماده می‌کند.',
          careerProspects: 'Graduates can transfer to university programs or work in various entry-level positions.',
          careerProspectsFa: 'فارغ‌التحصیلان می‌توانند به برنامه‌های دانشگاهی منتقل شوند یا در مشاغل مختلف سطح ابتدایی کار کنند.',
          programUrl: 'https://www.alexandercollege.ca/associate-of-arts',
          isActive: true,
          isPublished: true,
        }),
        storage.createProgram({
          name: 'Post-Baccalaureate Diploma - Law Enforcement Studies',
          nameEn: 'Post-Baccalaureate Diploma - Law Enforcement Studies',
          nameFa: 'دیپلم فوق‌لیسانس - مطالعات اجرای قانون',
          institutionId: institutions[3].id,
          programLevelId: programLevels[1].id,
          fieldOfStudyId: fieldsOfStudy[4].id,
          duration: 24,
          durationText: '24 months',
          durationTextFa: '۲۴ ماه',
          tuitionCAD: '18300.00',
          applicationFee: '150.00',
          currency: 'CAD',
          isOnline: false,
          isPartTime: false,
          isCoOp: false,
          hasInternship: true,
          minimumGPA: '3.00',
          englishRequirement: 'IELTS 7.0',
          additionalRequirements: 'Bachelor\'s degree and background check required',
          additionalRequirementsFa: 'مدرک کارشناسی و بررسی سوابق لازم است',
          tags: JSON.stringify(['Instant Submission', 'Instant Offer']),
          successPrediction: 'Very High',
          instantSubmission: true,
          instantOffer: true,
          intakes: JSON.stringify([
            { term: 'Jan 2026', available: true, deadline: '2025-11-15' },
            { term: 'May 2026', available: true, deadline: '2026-03-15' },
            { term: 'Sep 2026', available: true, deadline: '2026-07-15' }
          ]),
          description: 'This program prepares graduates for careers in law enforcement and public safety.',
          descriptionFa: 'این برنامه فارغ‌التحصیلان را برای مشاغل در اجرای قانون و ایمنی عمومی آماده می‌کند.',
          careerProspects: 'Graduates can work as police officers, security specialists, and corrections officers.',
          careerProspectsFa: 'فارغ‌التحصیلان می‌توانند به عنوان افسر پلیس، متخصص امنیت و افسر اصلاحات کار کنند.',
          programUrl: 'https://www.jibc.ca/programs/law-enforcement-studies',
          isActive: true,
          isPublished: true,
        }),
      ]);

      res.json({
        message: 'Database seeded successfully',
        data: {
          programLevels: programLevels.length,
          fieldsOfStudy: fieldsOfStudy.length,
          institutions: institutions.length,
          programs: programs.length,
        }
      });
    } catch (error) {
      console.error("Error seeding database:", error);
      res.status(500).json({ message: "Failed to seed database", error: error.message });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}