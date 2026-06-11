import NextAuth from "next-auth";
import authConfig from "@/auth.config";

// Instantiated from the edge-safe config only — no Prisma adapter here.
// Route protection logic lives in auth.config.ts (authorized callback).
export const { auth: middleware } = NextAuth(authConfig);

export const config = {
  // Run on all routes except Next.js internals, static assets, and the
  // Auth.js API routes themselves.
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)"],
};
