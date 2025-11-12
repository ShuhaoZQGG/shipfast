export default function Features() {
  const features = [
    {
      icon: "🔐",
      title: "Authentication",
      description: "Google OAuth and Magic Links with NextAuth. Secure, easy, and ready to go.",
    },
    {
      icon: "💳",
      title: "Stripe Payments",
      description: "Complete subscription handling with webhooks. Accept payments from day one.",
    },
    {
      icon: "📧",
      title: "Email Integration",
      description: "Transactional emails with Resend. DNS setup guides included.",
    },
    {
      icon: "🗄️",
      title: "Database Ready",
      description: "MongoDB with Mongoose. Schemas and models pre-configured.",
    },
    {
      icon: "🎨",
      title: "Beautiful UI",
      description: "Tailwind CSS and daisyUI components. Responsive and customizable.",
    },
    {
      icon: "🚀",
      title: "SEO Optimized",
      description: "Meta tags, sitemaps, and blog functionality built-in.",
    },
    {
      icon: "⚡",
      title: "Fast Performance",
      description: "Next.js 14 with App Router. Optimized for speed and SEO.",
    },
    {
      icon: "🔒",
      title: "Protected Routes",
      description: "Middleware and API route protection. Secure by default.",
    },
    {
      icon: "📱",
      title: "Fully Responsive",
      description: "Mobile-first design. Works perfectly on all devices.",
    },
  ];

  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Everything You Need to Ship Fast
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Stop wasting time on boilerplate. Focus on what makes your product unique.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="card hover:scale-105 transition-transform duration-200"
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
