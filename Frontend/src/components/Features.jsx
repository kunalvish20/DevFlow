import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

const Features = () => {
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const featureData = [
    {
      id: "ml",
      image: "https://cdn.prod.website-files.com/645d213d8e343b6af1224028/65293f3f67db73833ce15e80_Feature%201.png",
      heading: "Machine Learning Capabilities",
      paragraph: "Learn how our AI utilizes machine learning for intelligent decision-making.",
    },
    {
      id: "dl",
      image: "https://cdn.prod.website-files.com/645d213d8e343b6af1224028/65293f4098babfd4b2f78160_Feature%203.png",
      heading: "Deep Learning Neural Networks",
      paragraph: "Understand the neural networks at the heart of our AI.",
    },
    {
      id: "nlp",
      image: "https://cdn.prod.website-files.com/645d213d8e343b6af1224028/65293f40ace0c95f08dee68d_Feature%204.png",
      heading: "Natural Language Processing",
      paragraph: "Discover how we leverage NLP for language understanding.",
    },
    {
      id: "rt",
      image: "https://cdn.prod.website-files.com/645d213d8e343b6af1224028/65293f42481e6c18dd35a40c_Feature%205.png",
      heading: "Real-time Data Processing",
      paragraph: "Discover how our AI handles data in real-time for instant results.",
    },
    {
      id: "cv",
      image: "https://cdn.prod.website-files.com/645d213d8e343b6af1224028/65293f403cc760beea019ea8_Feature%202.png",
      heading: "Computer Vision Technology",
      paragraph: "See how our AI interprets and analyzes visual data.",
    },
  ];

  const getBentoGridStyles = (width) => {
    if (width < 768) {
      return {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "20px",
      };
    } else {
      return {
        display: "grid",
        gridTemplateColumns: "repeat(3, 325px)",
        gridTemplateRows: "auto auto",
        justifyContent: "center",
        gap: "20px",
        gridTemplateAreas: `
          "a  b  c"
          "d  b  e"
        `,
      };
    }
  };

  const getArea = (index) => {
    if (windowWidth < 768) return {};
    switch (index) {
      case 0: return { gridArea: "a" };
      case 1: return { gridArea: "b" };
      case 2: return { gridArea: "c" };
      case 3: return { gridArea: "d" };
      case 4: return { gridArea: "e" };
      default: return {};
    }
  };

  return (
    <section style={{ padding: "80px 20px", background: "#f8f9fb" }}>
      <div style={{ maxWidth: "1440px", margin: "0 auto", textAlign: "center" }}>
        <h2 style={{ fontSize: "42px", marginBottom: "40px", color: "#2e3a47" }}>
          Stay up to date with the latest <span style={{ color: "#007bff" }}>updates</span>
        </h2>

        <div style={getBentoGridStyles(windowWidth)}>
          {featureData.map((item, index) => (
            <motion.div
              key={item.id}
              style={{
                width: "325px",
                borderRadius: "16px",
                background: "white",
                padding: "24px",
                boxShadow: "0 15px 40px rgba(0, 0, 0, 0.08)",
                textAlign: "center",
                ...getArea(index),
              }}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              whileHover={{ scale: 1.03 }}
            >
              <img
                src={item.image}
                alt={item.heading}
                style={{ width: "100%", height: "auto", marginBottom: "16px", borderRadius: "12px" }}
              />
              <h3 style={{ fontSize: "20px", fontWeight: "600", marginBottom: "10px" }}>{item.heading}</h3>
              <p style={{ fontSize: "14px", color: "#6e7781" }}>{item.paragraph}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
