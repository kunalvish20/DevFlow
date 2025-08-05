import React, { useState } from 'react';

const TabSection = () => {
  const [activeTab, setActiveTab] = useState('Tab 1');

  const tabs = [
    {
      name: 'Tab 1',
      title: 'DLanguage-Agnostic Review',
      description: 'Receive precise and comprehensive code analysis across all major programming languages, ensuring your codebase stays .',
      image: {
        src: 'https://cdn.prod.website-files.com/645d213d8e343b6af1224028/652a8438675e9e3c3454b6a3_Tab%201.webp',
        srcSet: `
          https://cdn.prod.website-files.com/645d213d8e343b6af1224028/652a8438675e9e3c3454b6a3_Tab%201-p-500.webp 500w,
          https://cdn.prod.website-files.com/645d213d8e343b6af1224028/652a8438675e9e3c3454b6a3_Tab%201.webp 1160w
        `,
      },
    },
    {
      name: 'Tab 2',
      title: 'Proactive Code Recommendations',
      description: 'Our AI delivers clear, contextual recommendations to enhance code quality, boost performance, and eliminate potential bugs effectively.',
      image: {
        src: 'https://cdn.prod.website-files.com/645d213d8e343b6af1224028/652a8438675e9e3c3454b69a_Tab%202.webp',
        srcSet: `
          https://cdn.prod.website-files.com/645d213d8e343b6af1224028/652a8438675e9e3c3454b69a_Tab%202-p-500.webp 500w,
          https://cdn.prod.website-files.com/645d213d8e343b6af1224028/652a8438675e9e3c3454b69a_Tab%202.webp 1160w
        `,
      },
    },
    {
      name: 'Tab 3',
      title: 'Process Faster',
      description: 'Optimizes resource utilization to provide fast, accurate code assessments that keep pace with agile development demands',
      image: {
        src: 'https://cdn.prod.website-files.com/645d213d8e343b6af1224028/652a8438161daabd6bb149b6_Tab%203.webp',
        srcSet: `
          https://cdn.prod.website-files.com/645d213d8e343b6af1224028/652a8438161daabd6bb149b6_Tab%203-p-500.webp 500w,
          https://cdn.prod.website-files.com/645d213d8e343b6af1224028/652a8438161daabd6bb149b6_Tab%203.webp 1160w
        `,
      },
    },
  ];

  return (
    <div className="w-full max-w-[80vw] mx-auto px-4 py-12 bg-gray-50">
  {/* Tab Menu - Responsive & Centered */}
  <div className="flex flex-col md:flex-row justify-center items-center gap-4 mb-10">   {tabs.map((tab) => (
          <button
            key={tab.name}
            onClick={() => setActiveTab(tab.name)}
            className={`p-6 border rounded-lg text-left flex-1 transition-all duration-300 ${
              activeTab === tab.name
                ? 'bg-blue-100 border-blue-500'
                : 'bg-white border-gray-300 hover:border-blue-300'
            }`}
          >
            <h5 className="text-xl font-semibold mb-1">{tab.title}</h5>
            <p className="text-sm text-gray-600">{tab.description}</p>
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="w-full px-4">
        {tabs.map(
          (tab) =>
            activeTab === tab.name && (
              <div key={tab.name} className="w-full transition-opacity duration-300">
                <img
                  src={tab.image.src}
                  srcSet={tab.image.srcSet}
                  sizes="100vw"
                  alt={tab.title}
                  className="w-full h-auto max-h-[700px] object-cover rounded-lg shadow-md"
                  loading="eager"
                />
              </div>
            )
        )}
      </div>
    </div>
  );
};

export default TabSection;
