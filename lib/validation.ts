import { z } from "zod";
export const contactSchema = z.object({name:z.string().trim().min(2).max(100),email:z.string().trim().email().max(255),phone:z.string().trim().max(30).optional(),message:z.string().trim().max(2000).optional(),kind:z.string().trim().max(100).optional()});
export const signupSchema = z.object({name:z.string().trim().min(2).max(100),email:z.string().trim().email().max(255),password:z.string().min(8).max(100)});
