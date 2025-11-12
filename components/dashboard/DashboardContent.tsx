"use client";

import { useState } from "react";
import { Session } from "next-auth";
import { IUser } from "@/models/User";
import toast from "react-hot-toast";
import { signOut } from "next-auth/react";

interface DashboardContentProps {
  user: IUser;
  session: Session;
}

export default function DashboardContent({ user, session }: DashboardContentProps) {
  const [isLoading, setIsLoading] = useState(false);

  const handleManageSubscription = async () => {
    setIsLoading(true);
    try {
      const response = await fetch("/api/stripe/create-portal", {
        method: "POST",
      });

      const data = await response.json();

      if (data.url) {
        window.location.href = data.url;
      } else {
        throw new Error(data.error || "Something went wrong");
      }
    } catch (error: any) {
      toast.error(error.message || "Failed to open billing portal");
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
            <button
              onClick={() => signOut({ callbackUrl: "/" })}
              className="text-gray-600 hover:text-gray-900"
            >
              Sign Out
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl p-8 text-white mb-8">
          <h2 className="text-3xl font-bold mb-2">
            Welcome back, {session.user.name || "there"}! 👋
          </h2>
          <p className="text-blue-100">
            You're all set up and ready to start building amazing things.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-gray-600 font-medium">Account Status</h3>
              <span className="text-2xl">✅</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">
              {user.hasAccess ? "Active" : "Inactive"}
            </p>
            <p className="text-sm text-gray-500 mt-1">
              {user.hasAccess ? "Full access enabled" : "Upgrade to access all features"}
            </p>
          </div>

          <div className="bg-white rounded-xl shadow p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-gray-600 font-medium">Member Since</h3>
              <span className="text-2xl">📅</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">
              {new Date(user.createdAt).toLocaleDateString("en-US", { month: "short", year: "numeric" })}
            </p>
            <p className="text-sm text-gray-500 mt-1">Your journey started here</p>
          </div>

          <div className="bg-white rounded-xl shadow p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-gray-600 font-medium">Projects</h3>
              <span className="text-2xl">🚀</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">Unlimited</p>
            <p className="text-sm text-gray-500 mt-1">Build as many as you want</p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl shadow p-8 mb-8">
          <h3 className="text-xl font-bold text-gray-900 mb-6">Quick Actions</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center p-4 border-2 border-gray-200 rounded-lg hover:border-primary hover:shadow-md transition-all duration-200"
            >
              <div className="text-3xl mr-4">📦</div>
              <div>
                <h4 className="font-semibold text-gray-900">View Code Repository</h4>
                <p className="text-sm text-gray-600">Access the full source code</p>
              </div>
            </a>

            <a
              href="https://docs.example.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center p-4 border-2 border-gray-200 rounded-lg hover:border-primary hover:shadow-md transition-all duration-200"
            >
              <div className="text-3xl mr-4">📚</div>
              <div>
                <h4 className="font-semibold text-gray-900">Read Documentation</h4>
                <p className="text-sm text-gray-600">Setup guides and tutorials</p>
              </div>
            </a>

            <a
              href="/blog"
              className="flex items-center p-4 border-2 border-gray-200 rounded-lg hover:border-primary hover:shadow-md transition-all duration-200"
            >
              <div className="text-3xl mr-4">📝</div>
              <div>
                <h4 className="font-semibold text-gray-900">Blog & Updates</h4>
                <p className="text-sm text-gray-600">Latest news and tutorials</p>
              </div>
            </a>

            {user.customerId && (
              <button
                onClick={handleManageSubscription}
                disabled={isLoading}
                className="flex items-center p-4 border-2 border-gray-200 rounded-lg hover:border-primary hover:shadow-md transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <div className="text-3xl mr-4">💳</div>
                <div className="text-left">
                  <h4 className="font-semibold text-gray-900">
                    {isLoading ? "Loading..." : "Manage Subscription"}
                  </h4>
                  <p className="text-sm text-gray-600">Update billing information</p>
                </div>
              </button>
            )}
          </div>
        </div>

        {/* Getting Started */}
        {!user.hasAccess && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-8">
            <h3 className="text-xl font-bold text-gray-900 mb-4">🎯 Get Full Access</h3>
            <p className="text-gray-700 mb-6">
              Upgrade to unlock all features including authentication, payments, email integration,
              and more.
            </p>
            <a href="/#pricing" className="btn-primary">
              View Pricing
            </a>
          </div>
        )}

        {user.hasAccess && (
          <div className="bg-green-50 border border-green-200 rounded-xl p-8">
            <h3 className="text-xl font-bold text-gray-900 mb-4">🎉 You're All Set!</h3>
            <p className="text-gray-700 mb-4">
              Start building your next big thing. Check out the documentation for setup instructions
              and best practices.
            </p>
            <div className="flex gap-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Get Started
              </a>
              <a
                href="https://discord.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                Join Discord Community
              </a>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
