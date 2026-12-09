import { NextResponse } from "next/server";
import { hash } from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { signupSchema } from "@/lib/validation";
export async function POST(request:Request){try{const parsed=signupSchema.safeParse(await request.json());if(!parsed.success)return NextResponse.json({error:"Enter a name, valid email, and password of at least 8 characters."},{status:400});const {name,email,password}=parsed.data;const normalized=email.toLowerCase();if(await prisma.user.findUnique({where:{email:normalized}}))return NextResponse.json({error:"An account with this email already exists."},{status:409});await prisma.user.create({data:{name,email:normalized,passwordHash:await hash(password,12)}});return NextResponse.json({ok:true},{status:201});}catch(error){console.error("Registration failed",error);return NextResponse.json({error:"Registration is unavailable. Please try again."},{status:503});}}
