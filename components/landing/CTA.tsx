import Link from "next/link";

export default function CTA() {
  return (
    <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-600">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
          Ready to Ship Your Startup?
        </h2>
        <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
          Join thousands of makers who have launched successful products. Start building today.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/auth/signin"
            className="bg-white text-primary px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors shadow-xl hover:shadow-2xl"
          >
            Get Started Now
          </Link>
          <Link
            href="#pricing"
            className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white/10 transition-colors"
          >
            View Pricing
          </Link>
        </div>
        <p className="mt-6 text-blue-100 text-sm">
          ⚡ Deploy in 5 minutes • 💰 One-time payment • 🔄 Lifetime updates
        </p>
      </div>
    </section>
  );
}
