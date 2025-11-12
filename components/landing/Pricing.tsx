"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function Pricing() {
  const { data: session } = useSession();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState<string | null>(null);

  const plans = [
    {
      name: "Starter",
      price: "$99",
      priceId: process.env.NEXT_PUBLIC_STRIPE_PRICE_ID_STARTER || "price_starter",
      description: "Perfect for side projects and MVPs",
      features: [
        "Complete Next.js boilerplate",
        "Authentication (Google OAuth + Magic Links)",
        "Stripe payment integration",
        "Email setup with Resend",
        "MongoDB database setup",
        "SEO optimization",
        "Lifetime updates",
        "Discord community access",
      ],
      popular: false,
    },
    {
      name: "Pro",
      price: "$199",
      priceId: process.env.NEXT_PUBLIC_STRIPE_PRICE_ID_PRO || "price_pro",
      description: "For serious founders who want it all",
      features: [
        "Everything in Starter",
        "Blog functionality with MDX",
        "Advanced dashboard templates",
        "Analytics integration",
        "Custom email templates",
        "Priority support",
        "1-on-1 onboarding call",
        "Access to all future features",
      ],
      popular: true,
    },
  ];

  const handleCheckout = async (priceId: string, planName: string) => {
    if (!session) {
      router.push("/auth/signin");
      return;
    }

    setIsLoading(planName);

    try {
      const response = await fetch("/api/stripe/create-checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ priceId }),
      });

      const data = await response.json();

      if (data.url) {
        window.location.href = data.url;
      } else {
        throw new Error(data.error || "Something went wrong");
      }
    } catch (error: any) {
      toast.error(error.message || "Failed to create checkout session");
      setIsLoading(null);
    }
  };

  return (
    <section id="pricing" className="py-20 bg-gradient-to-br from-indigo-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            One-time payment. Lifetime access. No subscriptions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative bg-white rounded-2xl shadow-xl p-8 ${
                plan.popular ? "ring-4 ring-primary scale-105" : ""
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 right-8 transform -translate-y-1/2">
                  <span className="bg-primary text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                <div className="text-5xl font-extrabold text-gray-900 mb-2">{plan.price}</div>
                <p className="text-gray-600">{plan.description}</p>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <svg
                      className="w-6 h-6 text-green-500 mr-3 flex-shrink-0"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => handleCheckout(plan.priceId, plan.name)}
                disabled={isLoading === plan.name}
                className={`w-full py-4 px-6 rounded-lg font-semibold text-lg transition-all duration-200 ${
                  plan.popular
                    ? "bg-primary text-white hover:bg-primary/90 shadow-lg hover:shadow-xl"
                    : "bg-gray-100 text-gray-900 hover:bg-gray-200"
                } disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                {isLoading === plan.name ? "Loading..." : "Get Started"}
              </button>
            </div>
          ))}
        </div>

        <p className="text-center text-gray-500 mt-8">
          Questions? Contact us at{" "}
          <a href="mailto:support@shipfast.com" className="text-primary hover:underline">
            support@shipfast.com
          </a>
        </p>
      </div>
    </section>
  );
}
