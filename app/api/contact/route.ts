import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { contactSchema } from "@/lib/validation";
export async function POST(request:Request){
 try{const parsed=contactSchema.safeParse(await request.json());if(!parsed.success)return NextResponse.json({error:"Please check your details and try again."},{status:400});const {name,email,phone,message,kind}=parsed.data;await prisma.booking.create({data:{name,email,message:[kind&&`Request: ${kind}`,phone&&`Phone: ${phone}`,message].filter(Boolean).join("\n")}});return NextResponse.json({ok:true},{status:201});}
 catch(error){console.error("Contact request failed",error);return NextResponse.json({error:"We couldn’t save your request. Please call 9655962759."},{status:503});}
}
