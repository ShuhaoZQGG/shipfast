import { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import EmailProvider from "next-auth/providers/email";
import { config, isSupabase } from "@/lib/config";

// Conditionally import adapters based on DATABASE_PROVIDER
let adapter: any;

if (isSupabase) {
  const { PrismaAdapter } = require("@auth/prisma-adapter");
  const prisma = require("@/lib/prisma").default;
  adapter = PrismaAdapter(prisma);
} else {
  const { MongoDBAdapter } = require("@auth/mongodb-adapter");
  const clientPromise = require("@/lib/mongodb-client").default;
  adapter = MongoDBAdapter(clientPromise);
}

export const authOptions: NextAuthOptions = {
  adapter: adapter,
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
    EmailProvider({
      server: {
        host: process.env.EMAIL_SERVER_HOST,
        port: Number(process.env.EMAIL_SERVER_PORT),
        auth: {
          user: process.env.EMAIL_SERVER_USER,
          pass: process.env.EMAIL_SERVER_PASSWORD,
        },
      },
      from: process.env.EMAIL_FROM,
    }),
  ],
  pages: {
    signIn: "/auth/signin",
    error: "/auth/error",
    verifyRequest: "/auth/verify",
  },
  callbacks: {
    async session({ session, user }) {
      if (session?.user) {
        session.user.id = user.id;
      }
      return session;
    },
  },
  session: {
    strategy: "database",
  },
};
