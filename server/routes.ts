import type { Express } from "express";
import { createServer, type Server } from "http";
import { z } from "zod";
import { programSearchSchema } from "@shared/schema";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { sendEmail } from "./emailService";
import { processPayment } from "./paymentService";
import { generateCryptoAddress } from "./cryptoService";

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Mock login for testing (temporary)
  app.get('/api/mock-login', async (req, res) => {
    const mockUser = {
      id: 'mock-user-123',
      email: 'test@example.com',
      firstName: 'Test',
      lastName: 'User',
      profileImageUrl: 'https://via.placeholder.com/150',
      citizenship: 'iranian',
      preferredLanguage: 'en'
    };
    
    req.session.user = mockUser;
    res.redirect('/');
  });

  // Mock logout
  app.get('/api/mock-logout', async (req, res) => {
    req.session.destroy(() => {
      res.redirect('/');
    });
  });

  // Auth routes
  app.get('/api/auth/user', async (req: any, res) => {
    try {
      // Check for mock session first
      if (req.session?.user) {
        return res.json(req.session.user);
      }

      // Check for real authentication
      if (!req.isAuthenticated() || !req.user?.claims?.sub) {
        return res.status(401).json({ message: "Unauthorized" });
      }

      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Institution routes
  app.get('/api/institutions', async (req, res) => {
    try {
      const institutions = await storage.getInstitutions();
      res.json(institutions);
    } catch (error) {
      console.error("Error fetching institutions:", error);
      res.status(500).json({ message: "Failed to fetch institutions" });
    }
  });

  app.get('/api/institutions/:id', async (req, res) => {
    try {
      const institution = await storage.getInstitutionById(req.params.id);
      if (!institution) {
        return res.status(404).json({ message: "Institution not found" });
      }
      res.json(institution);
    } catch (error) {
      console.error("Error fetching institution:", error);
      res.status(500).json({ message: "Failed to fetch institution" });
    }
  });

  // Program routes
  app.get('/api/programs', async (req, res) => {
    try {
      const programs = await storage.getPrograms();
      res.json(programs);
    } catch (error) {
      console.error("Error fetching programs:", error);
      res.status(500).json({ message: "Failed to fetch programs" });
    }
  });

  app.get('/api/programs/search', async (req, res) => {
    try {
      const filters = programSearchSchema.parse(req.query);
      const results = await storage.searchPrograms(filters);
      res.json(results);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid search parameters", errors: error.errors });
      }
      console.error("Error searching programs:", error);
      res.status(500).json({ message: "Failed to search programs" });
    }
  });

  app.get('/api/programs/:id', async (req, res) => {
    try {
      const program = await storage.getProgramById(req.params.id);
      if (!program) {
        return res.status(404).json({ message: "Program not found" });
      }
      res.json(program);
    } catch (error) {
      console.error("Error fetching program:", error);
      res.status(500).json({ message: "Failed to fetch program" });
    }
  });

  // Application routes
  app.post('/api/applications', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const applicationData = {
        ...req.body,
        userId,
        status: 'draft' as const,
        paymentStatus: 'pending' as const,
      };
      const application = await storage.createApplication(applicationData);
      res.json(application);
    } catch (error) {
      console.error("Error creating application:", error);
      res.status(500).json({ message: "Failed to create application" });
    }
  });

  app.get('/api/applications', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const applications = await storage.getUserApplications(userId);
      res.json(applications);
    } catch (error) {
      console.error("Error fetching applications:", error);
      res.status(500).json({ message: "Failed to fetch applications" });
    }
  });

  app.patch('/api/applications/:id', isAuthenticated, async (req: any, res) => {
    try {
      const application = await storage.updateApplication(req.params.id, req.body);
      res.json(application);
    } catch (error) {
      console.error("Error updating application:", error);
      res.status(500).json({ message: "Failed to update application" });
    }
  });

  // Payment routes
  app.post('/api/payments/stripe', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { amount, applicationId } = req.body;
      
      const paymentIntent = await processPayment({
        amount,
        method: 'credit_card',
        userId,
        applicationId,
      });
      
      res.json({ clientSecret: paymentIntent.client_secret });
    } catch (error) {
      console.error("Error creating payment intent:", error);
      res.status(500).json({ message: "Failed to create payment intent" });
    }
  });

  app.post('/api/payments/crypto', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { amount, currency, applicationId } = req.body;
      
      const cryptoAddress = await generateCryptoAddress(currency);
      
      const payment = await storage.createPayment({
        userId,
        applicationId,
        amount: amount.toString(),
        currency: 'CAD',
        method: currency.toLowerCase() as 'bitcoin' | 'ethereum' | 'usdt',
        status: 'pending',
        cryptoAddress,
        cryptoCurrency: currency,
      });
      
      res.json({ paymentId: payment.id, address: cryptoAddress, amount });
    } catch (error) {
      console.error("Error creating crypto payment:", error);
      res.status(500).json({ message: "Failed to create crypto payment" });
    }
  });

  app.get('/api/payments', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const payments = await storage.getUserPayments(userId);
      res.json(payments);
    } catch (error) {
      console.error("Error fetching payments:", error);
      res.status(500).json({ message: "Failed to fetch payments" });
    }
  });

  // Saved programs routes
  app.post('/api/saved-programs', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { programId, notes } = req.body;
      
      const savedProgram = await storage.saveProgram({
        userId,
        programId,
        notes,
      });
      
      res.json(savedProgram);
    } catch (error) {
      console.error("Error saving program:", error);
      res.status(500).json({ message: "Failed to save program" });
    }
  });

  app.delete('/api/saved-programs/:programId', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      await storage.unsaveProgram(userId, req.params.programId);
      res.json({ success: true });
    } catch (error) {
      console.error("Error unsaving program:", error);
      res.status(500).json({ message: "Failed to unsave program" });
    }
  });

  app.get('/api/saved-programs', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const savedPrograms = await storage.getUserSavedPrograms(userId);
      res.json(savedPrograms);
    } catch (error) {
      console.error("Error fetching saved programs:", error);
      res.status(500).json({ message: "Failed to fetch saved programs" });
    }
  });

  // Notification routes
  app.get('/api/notifications', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const notifications = await storage.getUserNotifications(userId);
      res.json(notifications);
    } catch (error) {
      console.error("Error fetching notifications:", error);
      res.status(500).json({ message: "Failed to fetch notifications" });
    }
  });

  app.patch('/api/notifications/:id/read', isAuthenticated, async (req, res) => {
    try {
      await storage.markNotificationAsRead(req.params.id);
      res.json({ success: true });
    } catch (error) {
      console.error("Error marking notification as read:", error);
      res.status(500).json({ message: "Failed to mark notification as read" });
    }
  });

  // Services routes (360 Solutions)
  app.get('/api/services', async (req, res) => {
    try {
      const services = await storage.getServices();
      res.json(services);
    } catch (error) {
      console.error("Error fetching services:", error);
      res.status(500).json({ message: "Failed to fetch services" });
    }
  });

  app.post('/api/service-orders', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const serviceOrder = await storage.createServiceOrder({
        ...req.body,
        userId,
      });
      res.json(serviceOrder);
    } catch (error) {
      console.error("Error creating service order:", error);
      res.status(500).json({ message: "Failed to create service order" });
    }
  });

  app.get('/api/service-orders', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const serviceOrders = await storage.getUserServiceOrders(userId);
      res.json(serviceOrders);
    } catch (error) {
      console.error("Error fetching service orders:", error);
      res.status(500).json({ message: "Failed to fetch service orders" });
    }
  });

  // Search history route
  app.post('/api/search-history', async (req, res) => {
    try {
      const userId = req.body.userId; // Optional for anonymous users
      const searchHistory = await storage.addSearchHistory(req.body);
      res.json(searchHistory);
    } catch (error) {
      console.error("Error adding search history:", error);
      res.status(500).json({ message: "Failed to add search history" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}