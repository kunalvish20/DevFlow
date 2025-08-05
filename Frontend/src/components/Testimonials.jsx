import React from "react";

const testimonials = [
  {
    name: "Rahul Sharma",
    role: "CTO, TechSolutions India",
    avatarColor: "bg-blue-600",
    message:
      "This platform transformed our development workflow. The AI suggestions reduced our code review time by 40%, and our team is more productive than ever. Highly recommended for tech startups!",
  },
  {
    name: "Emily Chen",
    role: "Senior Developer, Silicon Valley",
    avatarColor: "bg-pink-500",
    message:
      "As a remote developer, this tool has been game-changing. The real-time collaboration features are seamless, and the AI catches bugs I might miss. It's like having an extra senior dev on my team.",
  },
  {
    name: "Tanish Patel",
    role: "Product Manager, Mumbai",
    avatarColor: "bg-teal-500",
    message:
      "Our customer satisfaction scores improved by 35% after implementing their UI components. The support team is exceptionally responsive - they even accommodated our custom requests.",
  },
  {
    name: "James Wilson",
    role: "Lead Architect, London",
    avatarColor: "bg-purple-600",
    message:
      "The performance optimization tools saved us thousands in cloud costs. We've standardized this across all our projects. The ROI was evident within the first quarter itself.",
  },
  {
    name: "Priya Gupta",
    role: "Founder, Delhi Startup",
    avatarColor: "bg-orange-500",
    message:
      "As a non-technical founder, I appreciate how intuitive the platform is. I can now understand our development progress without needing deep technical knowledge. A must for founder-led teams!",
  },
  {
    name: "Michael Rodriguez",
    role: "Engineering Director, New York",
    avatarColor: "bg-indigo-600",
    message:
      "We evaluated 7 similar platforms and this stood out for its clean interface and powerful features. The automated documentation generator alone saves us 20 hours per sprint.",
  },
];

const Testimonials = () => {
  return (
    <section className="py-24 px-4 sm:px-8 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Trusted by developers and teams at
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Join thousands of satisfied customers who've accelerated their development process
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((item, idx) => (
            <div
              key={idx}
              className="rounded-xl p-6 bg-white shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100 transform hover:-translate-y-1"
            >
              <div className="flex items-start mb-6">
                <div className={`w-12 h-12 flex items-center justify-center text-white font-bold rounded-full ${item.avatarColor} flex-shrink-0`}>
                  {item.name.charAt(0)}
                </div>
                <div className="ml-4">
                  <p className="text-gray-900 font-semibold">{item.name}</p>
                  <p className="text-gray-500 text-sm">{item.role}</p>
                </div>
              </div>
              <p className="text-gray-700 leading-relaxed">
                <span className="text-2xl leading-none text-gray-300 mr-1">"</span>
                {item.message}
                <span className="text-2xl leading-none text-gray-300 ml-1">"</span>
              </p>
              <div className="mt-6 flex items-center">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 text-yellow-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <button className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg shadow-md hover:shadow-lg transition duration-300">
            Read more testimonials
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;