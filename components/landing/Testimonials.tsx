export default function Testimonials() {
  const testimonials = [
    {
      name: "Alex Rivera",
      role: "Founder @ TaskFlow",
      image: "👨‍💼",
      content:
        "Launched my SaaS in 5 days using this boilerplate. Made $2,500 in the first month. Best investment I've made!",
      revenue: "$2.5K MRR",
    },
    {
      name: "Sarah Chen",
      role: "Indie Hacker",
      image: "👩‍💻",
      content:
        "I saved weeks of development time. The authentication and payment setup alone is worth the price.",
      revenue: "$5K MRR",
    },
    {
      name: "Marcus Johnson",
      role: "Developer",
      image: "👨‍🚀",
      content:
        "Clean code, great documentation, and everything just works. Shipped 3 projects with this already.",
      revenue: "3 Launches",
    },
    {
      name: "Emily Watson",
      role: "Product Manager",
      image: "👩‍🎨",
      content:
        "Even as a non-technical founder, I could understand the codebase. Got my MVP live in a week!",
      revenue: "$1.2K MRR",
    },
    {
      name: "David Park",
      role: "Full-stack Developer",
      image: "👨‍💼",
      content:
        "The Stripe integration is flawless. Webhooks, subscriptions, everything is handled perfectly.",
      revenue: "$8K MRR",
    },
    {
      name: "Lisa Anderson",
      role: "Startup Founder",
      image: "👩‍💼",
      content:
        "Went from idea to paying customers in 10 days. This boilerplate is a game-changer for founders.",
      revenue: "$3.5K MRR",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Loved by Makers Worldwide
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Join thousands of developers who have launched successful products with our boilerplate.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow duration-200"
            >
              <div className="flex items-center mb-4">
                <div className="text-4xl mr-4">{testimonial.image}</div>
                <div>
                  <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                </div>
              </div>
              <p className="text-gray-700 mb-4">{testimonial.content}</p>
              <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold inline-block">
                {testimonial.revenue}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
