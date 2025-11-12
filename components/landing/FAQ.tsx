"use client";

import { useState } from "react";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "What's included in the boilerplate?",
      answer:
        "You get a complete Next.js 14 application with authentication (Google OAuth + Magic Links), Stripe payment integration, email setup with Resend, MongoDB database configuration, landing page components, dashboard templates, SEO optimization, and more. Everything you need to launch your SaaS.",
    },
    {
      question: "Is this a one-time payment?",
      answer:
        "Yes! You pay once and get lifetime access to the boilerplate and all future updates. No recurring subscriptions or hidden fees.",
    },
    {
      question: "Do I need coding experience?",
      answer:
        "Basic knowledge of React and Next.js is recommended. The codebase is well-documented and structured, making it easy to understand and customize even if you're not an expert.",
    },
    {
      question: "Can I use this for multiple projects?",
      answer:
        "Absolutely! Once you purchase, you can use the boilerplate for unlimited projects - whether they're your own startups, client work, or side projects.",
    },
    {
      question: "What technologies does it use?",
      answer:
        "Next.js 14 (App Router), TypeScript, Tailwind CSS, daisyUI, NextAuth, Stripe, MongoDB, Resend for emails, and more. All modern, production-ready technologies.",
    },
    {
      question: "Do you offer refunds?",
      answer:
        "Yes! If you're not satisfied within 7 days of purchase, contact us for a full refund. No questions asked.",
    },
    {
      question: "How do I get support?",
      answer:
        "You get access to our Discord community where you can ask questions and get help from other users. Pro plan members also get priority email support and a 1-on-1 onboarding call.",
    },
    {
      question: "How often is it updated?",
      answer:
        "We regularly update the boilerplate with new features, security patches, and dependency updates. All updates are free for lifetime.",
    },
  ];

  return (
    <section id="faq" className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-600">Got questions? We've got answers.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden">
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
              >
                <span className="font-semibold text-gray-900 text-lg">{faq.question}</span>
                <svg
                  className={`w-6 h-6 text-gray-500 transform transition-transform ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              {openIndex === index && (
                <div className="px-6 pb-4">
                  <p className="text-gray-600">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
