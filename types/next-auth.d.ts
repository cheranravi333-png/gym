import "next-auth";
declare module "next-auth" {
  interface User { role?: "MEMBER" | "ADMIN" }
  interface Session { user: { id: string; role: "MEMBER" | "ADMIN" } & import("next-auth").DefaultSession["user"] }
}
declare module "next-auth/jwt" {
  interface JWT { id?: string; role?: "MEMBER" | "ADMIN" }
}
