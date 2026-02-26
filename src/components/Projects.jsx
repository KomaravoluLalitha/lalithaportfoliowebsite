// src/components/Projects.jsx
import React, { useEffect, useRef } from "react";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import "./Projects.css";

export default function Projects() {
  // We'll use a single array of refs. We reset it on each render below.
  const projectsRef = useRef([]);

  // Categorized projects data
  const categorizedProjects = {
    "Full Stack Web Developemnt ": [
      {
        title: "Full Stack E-Commerce Web Application",
        description:
          "Built a full-stack MERN eCommerce platform with user and admin dashboards, secure authentication, payment integration (Stripe & Razorpay), and product management using React, Node.js, Express, and MongoDB. ",
        github: "https://github.com/KomaravoluLalitha/Ecommerce-full-stack-project-using-MERN-stack",
        preview: "https://ecommerce-full-stack-project-mern-s.vercel.app/",
      },
      {
        title: "QuickBlog Application",
        description:
          "Developed a MERN-based blogging application with secure authentication, admin controls, AI content integration, and image upload functionality.",
        github: "https://github.com/KomaravoluLalitha/Full-stack-Mern-AI-Blog-project",
        preview: "https://full-stack-mern-ai-blog.vercel.app"
      },
      
    ],
    "Data Analysis and Machine learning " : [
      {
        title: " Blinkit Sales & Performance Analysis ",
        description: " Performed end-to-end sales analysis on 8,523 records using Python and SQL, building interactive Power BI and Excel dashboards to deliver actionable insights, ensuring 100% data integrity and analyzing $1.2M in total sales performance.",
        github: "https://github.com/KomaravoluLalitha/BlinkIT-data-analysis",
        preview: "",
      },
      {
        title: "E-Pilots:Hard Landing Prediction System",
        description: "Developed a hybrid LSTM-based aviation safety model using 58K+ flight sensor records to predict hard landings in real time, achieving 95% sensitivity and 96% specificity with a Python-based cockpit visualization interface.",
        github: "https://github.com/KomaravoluLalitha/E-Pilot-HardLandingPrediction",
        preview: "",
      },
      {
        title: "Illegible-Handwriting-to-smart-prescriptions",
        description: "Developed a Voice-Based Smart Prescription with ML-based symptom analysis (132 symptoms, 42 diseases), converting speech and handwritten inputs into structured digital prescriptions with 98.5% accuracy and a Tkinter-based dashboard for efficient record management.",
        github: "https://github.com/KomaravoluLalitha/Illegible-Handwriting-to-smart-prescriptions",
        preview: "",
      },
      
    ],

   
     
    // Add more categories later: "React", "Node", "Full-Stack", etc.
  };

  // reset refs on every render to avoid stale refs
  projectsRef.current = [];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.25 }
    );

    projectsRef.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // helper to add refs
  const addToRefs = (el) => {
    if (el && !projectsRef.current.includes(el)) {
      projectsRef.current.push(el);
    }
  };

  return (
    <section id="projects" className="section projects-section">
      <h2>Projects</h2>
   

      <div className="projects-wrapper">
        {Object.entries(categorizedProjects).map(([category, projects]) => (
          <div key={category} className="project-category">
            <h3 className="category-title">{category}</h3>
            <div className="project-grid">
              {projects.map((project, index) => (
                <article
                  key={`${category}-${index}`}
                  className="project-card hidden"
                  ref={addToRefs}
                >
                  <header className="project-header">
                    <h4>{project.title}</h4>
                  </header>

                  <p className="project-desc">{project.description}</p>

                  <div className="project-links">
                    {project.github && (
                      <a
                        href={project.github}
                        className="btn-outline"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} source code`}
                      >
                        <FaGithub /> <span>Code</span>
                      </a>
                    )}
                    {project.preview && (
                      <a
                        href={project.preview}
                        className="btn-outline"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} preview`}
                      >
                        <FaExternalLinkAlt /> <span>Preview</span>
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
