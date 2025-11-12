// Database configuration
// Set DATABASE_PROVIDER to either 'mongodb' or 'supabase' in your .env file

export const config = {
  database: {
    provider: (process.env.DATABASE_PROVIDER || "mongodb") as "mongodb" | "supabase",
  },
  app: {
    name: process.env.NEXT_PUBLIC_APP_NAME || "ShipFast Boilerplate",
    url: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
    description: process.env.NEXT_PUBLIC_APP_DESCRIPTION || "Ship your startup in days, not weeks",
  },
} as const;

export const isSupabase = config.database.provider === "supabase";
export const isMongoDB = config.database.provider === "mongodb";
