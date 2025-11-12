import { MongoClient } from "mongodb";

// Only initialize MongoDB client if using MongoDB (not Supabase)
const isSupabase = process.env.DATABASE_PROVIDER === "supabase";

if (!isSupabase && !process.env.DATABASE_URL) {
  throw new Error('Invalid/Missing environment variable: "DATABASE_URL"');
}

let clientPromise: Promise<MongoClient>;

if (!isSupabase) {
  const uri = process.env.DATABASE_URL!;
  const options = {};
  let client: MongoClient;

  if (process.env.NODE_ENV === "development") {
    let globalWithMongo = global as typeof globalThis & {
      _mongoClientPromise?: Promise<MongoClient>;
    };

    if (!globalWithMongo._mongoClientPromise) {
      client = new MongoClient(uri, options);
      globalWithMongo._mongoClientPromise = client.connect();
    }
    clientPromise = globalWithMongo._mongoClientPromise;
  } else {
    client = new MongoClient(uri, options);
    clientPromise = client.connect();
  }
} else {
  // If using Supabase, export a dummy promise that won't be used
  clientPromise = Promise.resolve(null as any);
}

export default clientPromise;
