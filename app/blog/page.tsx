import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

// Sample blog posts - in production, fetch from database or MDX files
const blogPosts = [
  {
    slug: "getting-started-with-nextjs",
    title: "Getting Started with Next.js 14",
    excerpt: "Learn how to build modern web applications with Next.js 14 and the new App Router.",
    date: "2024-01-15",
    author: "John Doe",
    category: "Tutorial",
    readTime: "5 min read",
  },
  {
    slug: "stripe-integration-guide",
    title: "Complete Guide to Stripe Integration",
    excerpt: "Everything you need to know about integrating Stripe payments into your SaaS application.",
    date: "2024-01-10",
    author: "Jane Smith",
    category: "Development",
    readTime: "8 min read",
  },
  {
    slug: "authentication-best-practices",
    title: "Authentication Best Practices for 2024",
    excerpt: "Security best practices for implementing authentication in modern web applications.",
    date: "2024-01-05",
    author: "Mike Johnson",
    category: "Security",
    readTime: "6 min read",
  },
];

export const metadata = {
  title: "Blog - ShipFast Boilerplate",
  description: "Learn about Next.js, SaaS development, and startup best practices.",
};

export default function Blog() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">Blog</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Tutorials, guides, and best practices for building and launching your startup.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-200 overflow-hidden"
            >
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-semibold">
                    {post.category}
                  </span>
                  <span className="text-gray-500 text-sm">{post.readTime}</span>
                </div>

                <h2 className="text-2xl font-bold text-gray-900 mb-3 hover:text-primary transition-colors">
                  {post.title}
                </h2>

                <p className="text-gray-600 mb-4">{post.excerpt}</p>

                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span>{post.author}</span>
                  <time>{new Date(post.date).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric"
                  })}</time>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
