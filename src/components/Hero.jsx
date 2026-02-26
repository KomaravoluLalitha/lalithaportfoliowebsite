import React, { useEffect, useRef, useState } from "react";
import "../style.css";

export default function Hero() {
  const heroRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect(); // Stop observing once visible
        }
      },
      { threshold: 0.3 } // Trigger when 30% of the hero is visible
    );

    if (heroRef.current) observer.observe(heroRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="hero" className="hero" ref={heroRef}>
      <div className={`hero-content ${visible ? "fade-in" : ""}`}>
        <div className="hero-text">
          <h1>
            Hi, I'm <span className="highlight">Komaravolu Naga Lalitha Sri</span>
          </h1>
          <h3>Software Engineer | MERN Stack Developer | Data Analyst  </h3>
          <p>
            I build scalable web applications and transform complex data into actionable insights.Passionate about combining strong software engineering with data-driven decision-making to solve real-world challenges.
          </p>
          <a href="#projects" className="btn">
            View My Work
          </a>
        </div>
        {/* <div className="hero-img">
          <img src="./profile.png" alt="Lalitha" />
        </div> */}
      </div>
    </section>
  );
}
