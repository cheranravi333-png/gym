import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
export async function POST(request:Request){try{const {email}=z.object({email:z.string().email().max(255)}).parse(await request.json());await prisma.newsletterSubscriber.upsert({where:{email},update:{},create:{email}});return NextResponse.json({ok:true},{status:201});}catch{return NextResponse.json({error:"Enter a valid email address."},{status:400});}}
