import type { NextAuthConfig } from "next-auth";

// Edge-safe config: imported by middleware, so it must not pull in Prisma
// or bcryptjs (Node-only). The full config lives in src/auth.ts.

const PUBLIC_PATHS = ["/", "/login", "/signup"];

export default {
  pages: {
    signIn: "/login",
  },
  providers: [],
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const isPublic = PUBLIC_PATHS.includes(nextUrl.pathname);

      // Logged-in users have no business on the auth pages
      if (isLoggedIn && (nextUrl.pathname === "/login" || nextUrl.pathname === "/signup")) {
        return Response.redirect(new URL("/dashboard", nextUrl));
      }

      // Everything not explicitly public requires a session;
      // returning false redirects to pages.signIn
      return isPublic || isLoggedIn;
    },
  },
} satisfies NextAuthConfig;
