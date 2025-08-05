import React from "react";

const AboutUs = () => {
  return (
    <section className="min-h-screen bg-white px-4 md:px-6 py-20" id="about">
      {/* Boxed container */}
      <div className="max-w-screen-xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        
        {/* Floating 3D-like Image */}
        <div className="relative transform transition-transform duration-700 hover:rotate-2 hover:scale-105">
          <img
            src="https://cdn.prod.website-files.com/645d213d8e343b6af1224028/6529435cfe3224fd92e4e7ef_Img%201.webp"
            alt="AI Screenshot"
            className="rounded-2xl w-[400px] h-[500px] shadow-2xl transform rotate-[20deg] hover:rotate-0 transition-all duration-500"
          />
        </div>

        {/* Text Content */}
        <div className="space-y-6">
          <p className="text-indigo-600 font-semibold text-sm uppercase tracking-wide">
            AI innovation
          </p>
          <h2 className="text-4xl md:text-5xl font-bold leading-tight text-gray-900">
            Building a better tomorrow with AI <span className="text-indigo-600">innovation</span>
          </h2>
          <p className="text-gray-600 text-lg">
            Mattis cras nec eget urna in iaculis tellus. Condimentum sit quis rhoncus leo ligula.
            Duis eget sollicitudin fringilla id adipiscing elit.
          </p>

          {/* Feature 1 */}
          <div className="flex gap-4 items-start">
            <img
              src="https://cdn.prod.website-files.com/645d213d8e343b6af1224028/652937c34541ededc850ceb6_terminal-box.svg"
              alt="AI-Driven Icon"
              className="w-10 h-10"
            />
            <div>
              <h4 className="text-xl font-semibold">AI-Driven Software</h4>
              <p className="text-gray-600">
                Viverra nisl viverra eget augue senectus pellentesque sagittis sagittis. Tincidunt rhoncus integer.
              </p>
            </div>
          </div>

          {/* Feature 2 */}
          <div className="flex gap-4 items-start">
            <img
              src="https://cdn.prod.website-files.com/645d213d8e343b6af1224028/652937c398937d1c7060d1d5_magic.svg"
              alt="Powered Tools Icon"
              className="w-10 h-10"
            />
            <div>
              <h4 className="text-xl font-semibold">Powered Tools</h4>
              <p className="text-gray-600">
                Commodo vulputate sed tellus nulla. Consequat morbi dui tristique et. Tincidunt varius augue.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
