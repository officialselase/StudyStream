import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import { z } from "zod";
import { storage } from "./storage";
import { insertUserSchema, insertForumPostSchema, insertForumReplySchema, insertForumFollowSchema } from "@shared/schema";
import { 
  validateUser, 
  validateForumPost, 
  validateForumReply, 
  handleValidationErrors,
  getSecurityStatus,
  getSecurityConfig,
  asyncErrorHandler 
} from "./security/index.js";

export async function registerRoutes(app: Express): Promise<Server> {
  // Initialize default forum categories
  await initializeForumCategories();

  // Security status endpoints
  app.get("/api/security/status", asyncErrorHandler(async (req: Request, res: Response) => {
    const status = getSecurityStatus();
    res.json(status);
  }));

  app.get("/api/security/config", asyncErrorHandler(async (req: Request, res: Response) => {
    const config = getSecurityConfig();
    res.json(config);
  }));

  // User routes with validation
  app.post("/api/users", 
    validateUser,
    handleValidationErrors,
    asyncErrorHandler(async (req: Request, res: Response) => {
      const userData = insertUserSchema.parse(req.body);
      const user = await storage.createUser(userData);
      res.json(user);
    })
  );

  app.get("/api/users/:id", asyncErrorHandler(async (req: Request, res: Response) => {
    const user = await storage.getUser(req.params.id);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    res.json(user);
  }));

  // Forum category routes
  app.get("/api/forum-categories", asyncErrorHandler(async (req: Request, res: Response) => {
    const categories = await storage.getForumCategories();
    res.json(categories);
  }));

  // Forum post routes with validation
  app.post("/api/forum-posts",
    validateForumPost,
    handleValidationErrors,
    asyncErrorHandler(async (req: Request, res: Response) => {
      const postData = insertForumPostSchema.parse(req.body);
      const post = await storage.createForumPost(postData);
      res.json(post);
    })
  );

  app.get("/api/forum-posts/recent", asyncErrorHandler(async (req: Request, res: Response) => {
    const posts = await storage.getRecentForumPosts();
    res.json(posts);
  }));

  app.get("/api/forum-posts/category/:categoryId", asyncErrorHandler(async (req: Request, res: Response) => {
    const posts = await storage.getForumPostsByCategory(req.params.categoryId);
    res.json(posts);
  }));

  // Forum follow routes
  app.post("/api/forum-follows", asyncErrorHandler(async (req: Request, res: Response) => {
    const { userId, categoryId } = req.body;
    if (!userId || !categoryId) {
      return res.status(400).json({ error: "User ID and category ID are required" });
    }

    const isAlreadyFollowing = await storage.isFollowingForum(userId, categoryId);
    if (isAlreadyFollowing) {
      return res.status(400).json({ error: "Already following this forum" });
    }

    const follow = await storage.followForum(userId, categoryId);
    res.json(follow);
  }));

  app.delete("/api/forum-follows/:userId/:categoryId", asyncErrorHandler(async (req: Request, res: Response) => {
    const { userId, categoryId } = req.params;
    await storage.unfollowForum(userId, categoryId);
    res.json({ success: true });
  }));

  app.get("/api/forum-follows/:userId/check/:categoryId", asyncErrorHandler(async (req: Request, res: Response) => {
    const { userId, categoryId } = req.params;
    const isFollowing = await storage.isFollowingForum(userId, categoryId);
    res.json({ isFollowing });
  }));

  app.get("/api/forum-follows/:userId", asyncErrorHandler(async (req: Request, res: Response) => {
    const { userId } = req.params;
    const followedForums = await storage.getUserFollowedForums(userId);
    res.json(followedForums);
  }));

  app.get("/api/forum-follows/:userId/posts", asyncErrorHandler(async (req: Request, res: Response) => {
    const { userId } = req.params;
    const posts = await storage.getFollowedForumPosts(userId);
    res.json(posts);
  }));

  // AI Assistant route
  app.post("/api/ai/chat", asyncErrorHandler(async (req: Request, res: Response) => {
    const { message } = req.body;
    if (!message || typeof message !== 'string') {
      return res.status(400).json({ error: "Message is required" });
    }

    // TODO: Integrate with actual AI service (e.g., Gemini API)
    // For now, return a mock response
    const response = generateAIResponse(message);
    
    res.json({ response });
  }));

  const httpServer = createServer(app);
  return httpServer;
}

async function initializeForumCategories() {
  // Initialize default forum categories if they don't exist
  const defaultCategories = [
    {
      name: "General Cancer Support",
      description: "General discussions about cancer journey, experiences, and mutual support.",
      icon: "users",
      color: "primary",
    },
    {
      name: "Breast Cancer Forum",
      description: "Support and information specifically for breast cancer patients and survivors.",
      icon: "heart",
      color: "pink",
    },
    {
      name: "Caregivers' Corner",
      description: "A dedicated space for caregivers to share experiences, advice, and support.",
      icon: "hand-heart",
      color: "green",
    },
    {
      name: "Survivor Stories",
      description: "Inspiring testimonials and stories of hope from cancer survivors.",
      icon: "star",
      color: "yellow",
    },
    {
      name: "Mental Health Support",
      description: "Discussions on coping mechanisms, anxiety, depression, and emotional wellness.",
      icon: "brain",
      color: "purple",
    },
    {
      name: "Ghana-Specific Support",
      description: "Local resources, healthcare navigation, and Ghana-specific cancer experiences.",
      icon: "map-pin",
      color: "orange",
    },
  ];

  for (const category of defaultCategories) {
    try {
      await storage.createForumCategory(category);
    } catch (error) {
      // Category might already exist, continue
      console.log(`Category ${category.name} already exists or error creating:`, error);
    }
  }
}

function generateAIResponse(message: string): string {
  const lowerMessage = message.toLowerCase();

  if (lowerMessage.includes('chemo') || lowerMessage.includes('side effect')) {
    return `Chemotherapy can cause various side effects, though not everyone experiences all of them. Common side effects include:

• Fatigue and weakness
• Nausea and vomiting  
• Hair loss
• Decreased blood cell counts
• Increased infection risk
• Mouth sores
• Changes in appetite

Remember that your medical team can help manage these effects with medications and supportive care. Always discuss any concerns with your oncologist.`;
  }

  if (lowerMessage.includes('screening') || lowerMessage.includes('accra')) {
    return "In Accra, you can find cancer screening at Korle-Bu Teaching Hospital, 37 Military Hospital, and several private facilities. The Ghana Health Service also runs community screening programs. For specific appointments and services, I recommend calling ahead to confirm availability and requirements.";
  }

  if (lowerMessage.includes('stress') || lowerMessage.includes('manage')) {
    return "Managing stress during treatment is important for your overall well-being. Consider these strategies:\n\n• Practice meditation or deep breathing exercises\n• Engage in gentle exercise as approved by your doctor\n• Join support groups to connect with others\n• Talk with counselors or therapists\n• Maintain hobbies and activities you enjoy\n• Stay connected with family and friends\n\nMany find that connecting with others who understand their experience helps significantly.";
  }

  if (lowerMessage.includes('support') || lowerMessage.includes('group')) {
    return "Ghana has several support resources available:\n\n• Ghana Cancer Society - provides advocacy and support programs\n• Hospital-based support groups at major medical centers\n• Online communities like this platform\n• Local churches and community centers often host support meetings\n• The National Cancer Control Programme offers resources\n\nFor specific locations and meeting times, I recommend contacting these organizations directly or asking at your treatment center.";
  }

  return "Thank you for your question. While I can provide general information about cancer-related topics, I'd recommend discussing specific medical concerns with your healthcare provider. Is there a particular aspect of cancer care or support you'd like to know more about?";
}
