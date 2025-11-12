import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
    // You can add additional logic here
    return NextResponse.next();
  },
  {
    callbacks: {
      // For database sessions, we need to check req instead of token
      authorized: ({ req }) => {
        // Get the session token from cookies
        const token = req.cookies.get("next-auth.session-token") || req.cookies.get("__Secure-next-auth.session-token");
        return !!token;
      },
    },
  }
);

// Protect these routes
export const config = {
  matcher: ["/dashboard/:path*", "/api/stripe/create-checkout", "/api/stripe/create-portal"],
};
