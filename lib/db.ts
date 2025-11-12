/**
 * Database abstraction layer
 * Provides a unified interface for both MongoDB and Supabase
 */

import { config, isSupabase } from "./config";
import prisma from "./prisma";
import connectDB from "./mongodb";
import User from "@/models/User";

export interface UserData {
  id: string;
  name?: string | null;
  email: string;
  emailVerified?: Date | null;
  image?: string | null;
  customerId?: string | null;
  priceId?: string | null;
  hasAccess: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// Get user by email
export async function getUserByEmail(email: string): Promise<UserData | null> {
  if (isSupabase) {
    const user = await prisma.user.findUnique({
      where: { email },
    });
    return user;
  } else {
    await connectDB();
    const user = await User.findOne({ email }).lean();
    if (!user) return null;
    return {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      emailVerified: user.emailVerified,
      image: user.image,
      customerId: user.customerId,
      priceId: user.priceId,
      hasAccess: user.hasAccess,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  }
}

// Get user by ID
export async function getUserById(id: string): Promise<UserData | null> {
  if (isSupabase) {
    const user = await prisma.user.findUnique({
      where: { id },
    });
    return user;
  } else {
    await connectDB();
    const user = await User.findById(id).lean();
    if (!user) return null;
    return {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      emailVerified: user.emailVerified,
      image: user.image,
      customerId: user.customerId,
      priceId: user.priceId,
      hasAccess: user.hasAccess,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  }
}

// Get user by customer ID
export async function getUserByCustomerId(customerId: string): Promise<UserData | null> {
  if (isSupabase) {
    const user = await prisma.user.findUnique({
      where: { customerId },
    });
    return user;
  } else {
    await connectDB();
    const user = await User.findOne({ customerId }).lean();
    if (!user) return null;
    return {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      emailVerified: user.emailVerified,
      image: user.image,
      customerId: user.customerId,
      priceId: user.priceId,
      hasAccess: user.hasAccess,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  }
}

// Update user
export async function updateUser(
  identifier: { id?: string; email?: string; customerId?: string },
  data: Partial<UserData>
): Promise<UserData | null> {
  if (isSupabase) {
    const where = identifier.id
      ? { id: identifier.id }
      : identifier.email
      ? { email: identifier.email }
      : { customerId: identifier.customerId! };

    const user = await prisma.user.update({
      where,
      data,
    });
    return user;
  } else {
    await connectDB();
    const filter = identifier.id
      ? { _id: identifier.id }
      : identifier.email
      ? { email: identifier.email }
      : { customerId: identifier.customerId };

    const user = await User.findOneAndUpdate(filter, data, { new: true }).lean();
    if (!user) return null;
    return {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      emailVerified: user.emailVerified,
      image: user.image,
      customerId: user.customerId,
      priceId: user.priceId,
      hasAccess: user.hasAccess,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  }
}

// Create user
export async function createUser(data: {
  email: string;
  name?: string;
  image?: string;
}): Promise<UserData> {
  if (isSupabase) {
    const user = await prisma.user.create({
      data: {
        ...data,
        hasAccess: false,
      },
    });
    return user;
  } else {
    await connectDB();
    const user = await User.create({
      ...data,
      hasAccess: false,
    });
    return {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      emailVerified: user.emailVerified,
      image: user.image,
      customerId: user.customerId,
      priceId: user.priceId,
      hasAccess: user.hasAccess,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  }
}
