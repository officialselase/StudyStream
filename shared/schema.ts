import { z } from "zod";

// TypeScript types that match Django models
// These types are used by the frontend to interact with the Django API

export interface User {
  id: number;
  username: string;
  email?: string;
  display_name?: string;
  is_anonymous: boolean;
  is_email_verified: boolean;
  last_login?: string;
  created_at: string;
  updated_at: string;
}

export interface ForumCategory {
  id: number;
  name: string;
  description?: string;
  icon?: string;
  color?: string;
  created_at: string;
}

export interface ForumPost {
  id: number;
  title: string;
  content: string;
  author_id: number;
  category_id: number;
  is_anonymous: boolean;
  likes_count: number;
  replies_count: number;
  is_moderated: boolean;
  moderation_status: 'PENDING' | 'APPROVED' | 'REJECTED';
  tags?: string[];
  created_at: string;
  updated_at: string;
  author?: User;
  category?: ForumCategory;
}

export interface ForumReply {
  id: number;
  content: string;
  author_id: number;
  post_id: number;
  parent_reply_id?: number;
  is_anonymous: boolean;
  is_moderated: boolean;
  moderation_status: 'PENDING' | 'APPROVED' | 'REJECTED';
  created_at: string;
  updated_at: string;
  author?: User;
}

export interface PostLike {
  id: number;
  user_id: number;
  post_id: number;
  created_at: string;
}

export interface ForumFollow {
  id: number;
  user_id: number;
  category_id: number;
  created_at: string;
}

// Validation schemas for forms
export const registerUserSchema = z.object({
  username: z.string().min(3).max(50).regex(/^[a-zA-Z0-9_-]+$/),
  email: z.string().email().optional(),
  password: z.string().min(12).max(128),
  display_name: z.string().min(1).max(100).optional(),
  is_anonymous: z.boolean().default(false),
});

export const loginUserSchema = z.object({
  username: z.string().min(1),
  password: z.string().min(1),
  remember_me: z.boolean().default(false),
});

export const createForumPostSchema = z.object({
  title: z.string().min(5).max(200).trim(),
  content: z.string().min(10).max(10000).trim(),
  category_id: z.number().int().positive(),
  is_anonymous: z.boolean().default(false),
  tags: z.array(z.string().min(1).max(50)).max(10).optional(),
});

export const createForumReplySchema = z.object({
  content: z.string().min(1).max(5000).trim(),
  post_id: z.number().int().positive(),
  parent_reply_id: z.number().int().positive().optional(),
  is_anonymous: z.boolean().default(false),
});

export const updateProfileSchema = z.object({
  display_name: z.string().min(1).max(100).optional(),
  email: z.string().email().optional(),
});

export const changePasswordSchema = z.object({
  current_password: z.string().min(1),
  new_password: z.string().min(12).max(128),
  confirm_password: z.string().min(1),
}).refine((data) => data.new_password === data.confirm_password, {
  message: "Passwords don't match",
  path: ["confirm_password"],
});

// Type exports for convenience
export type RegisterUser = z.infer<typeof registerUserSchema>;
export type LoginUser = z.infer<typeof loginUserSchema>;
export type CreateForumPost = z.infer<typeof createForumPostSchema>;
export type CreateForumReply = z.infer<typeof createForumReplySchema>;
export type UpdateProfile = z.infer<typeof updateProfileSchema>;
export type ChangePassword = z.infer<typeof changePasswordSchema>;

// Public user type (without sensitive data)
export type PublicUser = Omit<User, 'email' | 'is_email_verified'>;
