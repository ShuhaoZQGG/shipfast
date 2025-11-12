import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { notFound } from "next/navigation";

// Sample blog post data - in production, fetch from database or MDX files
const blogPosts: Record<string, any> = {
  "getting-started-with-nextjs": {
    title: "Getting Started with Next.js 14",
    date: "2024-01-15",
    author: "John Doe",
    category: "Tutorial",
    readTime: "5 min read",
    content: `
# Getting Started with Next.js 14

Next.js 14 introduces powerful new features that make building modern web applications easier than ever.

## What's New in Next.js 14?

The latest version of Next.js brings several exciting improvements:

- **App Router**: A new routing system built on React Server Components
- **Server Actions**: Simplified data mutations without API routes
- **Improved Performance**: Faster builds and better runtime performance
- **Enhanced Developer Experience**: Better error messages and debugging tools

## Setting Up Your First Project

Getting started with Next.js is straightforward:

\`\`\`bash
npx create-next-app@latest my-app
cd my-app
npm run dev
\`\`\`

This creates a new Next.js application with all the latest features enabled.

## App Router vs Pages Router

The App Router is the future of Next.js, offering:

1. Improved performance with React Server Components
2. Better data fetching patterns
3. Simplified routing and layouts
4. Enhanced loading and error states

## Conclusion

Next.js 14 is a powerful framework that makes it easy to build production-ready applications. Start exploring today!
    `,
  },
  "stripe-integration-guide": {
    title: "Complete Guide to Stripe Integration",
    date: "2024-01-10",
    author: "Jane Smith",
    category: "Development",
    readTime: "8 min read",
    content: `
# Complete Guide to Stripe Integration

Learn how to integrate Stripe payments into your Next.js application for accepting subscriptions and one-time payments.

## Why Stripe?

Stripe is the leading payment processor for online businesses, offering:

- Easy integration with modern web frameworks
- Comprehensive API documentation
- Built-in fraud protection
- Support for subscriptions and one-time payments

## Setting Up Stripe

First, create a Stripe account and get your API keys from the dashboard.

\`\`\`env
STRIPE_SECRET_KEY=sk_test_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
\`\`\`

## Creating Checkout Sessions

Use Stripe Checkout for a hosted payment page:

\`\`\`typescript
const session = await stripe.checkout.sessions.create({
  mode: 'subscription',
  line_items: [{ price: 'price_xxx', quantity: 1 }],
  success_url: 'https://yoursite.com/success',
  cancel_url: 'https://yoursite.com/cancel',
});
\`\`\`

## Handling Webhooks

Webhooks are crucial for keeping your database in sync with Stripe:

1. Set up a webhook endpoint
2. Verify webhook signatures
3. Handle different event types
4. Update your database accordingly

## Best Practices

- Always verify webhook signatures
- Use idempotency keys for API requests
- Test thoroughly with Stripe's test mode
- Handle errors gracefully

Start accepting payments today with Stripe!
    `,
  },
  "authentication-best-practices": {
    title: "Authentication Best Practices for 2024",
    date: "2024-01-05",
    author: "Mike Johnson",
    category: "Security",
    readTime: "6 min read",
    content: `
# Authentication Best Practices for 2024

Security is paramount when building web applications. Here are the best practices for implementing authentication in 2024.

## Use Established Libraries

Don't roll your own authentication. Use proven libraries like:

- NextAuth.js for Next.js applications
- Passport.js for Node.js
- Auth0 or Supabase for managed solutions

## Implement Multiple Auth Methods

Offer users different ways to sign in:

1. **OAuth Providers** (Google, GitHub, etc.)
2. **Magic Links** (passwordless email authentication)
3. **Traditional email/password** (with strong password requirements)

## Security Best Practices

### 1. Use HTTPS
Always use HTTPS in production. This encrypts data in transit.

### 2. Secure Session Management
- Use secure, httpOnly cookies
- Implement proper session expiration
- Rotate session tokens after authentication

### 3. Implement CSRF Protection
Protect against Cross-Site Request Forgery attacks with CSRF tokens.

### 4. Rate Limiting
Prevent brute force attacks by limiting authentication attempts.

## Password Requirements

If using passwords:

- Minimum 8 characters
- Require mix of letters, numbers, and symbols
- Use bcrypt or Argon2 for hashing
- Never store passwords in plain text

## Two-Factor Authentication

Add an extra layer of security with 2FA:

- SMS codes
- Authenticator apps
- Hardware keys

## Conclusion

Following these practices ensures your application's authentication is secure and user-friendly. Stay vigilant and keep security updated!
    `,
  },
};

export function generateStaticParams() {
  return Object.keys(blogPosts).map((slug) => ({
    slug,
  }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const post = blogPosts[params.slug];

  if (!post) {
    return {
      title: "Post Not Found",
    };
  }

  return {
    title: `${post.title} - ShipFast Blog`,
    description: post.content.substring(0, 160),
  };
}

export default function BlogPost({ params }: { params: { slug: string } }) {
  const post = blogPosts[params.slug];

  if (!post) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <Link
          href="/blog"
          className="inline-flex items-center text-primary hover:underline mb-8"
        >
          ← Back to Blog
        </Link>

        <header className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-semibold">
              {post.category}
            </span>
            <span className="text-gray-500 text-sm">{post.readTime}</span>
          </div>

          <h1 className="text-5xl font-bold text-gray-900 mb-4">{post.title}</h1>

          <div className="flex items-center gap-4 text-gray-600">
            <span>By {post.author}</span>
            <span>•</span>
            <time>
              {new Date(post.date).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
            </time>
          </div>
        </header>

        <div className="prose prose-lg max-w-none">
          <div
            className="bg-white rounded-xl shadow-md p-8"
            dangerouslySetInnerHTML={{ __html: post.content.replace(/\n/g, "<br/>") }}
          />
        </div>

        <div className="mt-12 p-8 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl text-white">
          <h3 className="text-2xl font-bold mb-2">Ready to Ship Your Startup?</h3>
          <p className="mb-6">
            Get the complete Next.js boilerplate with authentication, payments, and more.
          </p>
          <Link href="/#pricing" className="btn-primary bg-white text-primary hover:bg-gray-100">
            Get Started
          </Link>
        </div>
      </article>

      <Footer />
    </div>
  );
}
