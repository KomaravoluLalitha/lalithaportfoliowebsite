import React from "react";

export default function Experience() {
  const experiences = [
    
    {
      college: "Sri Durga Malleswara Siddhartha Mahila Kalasala",
      role: "Computer science Lecturer",
      duration: " 3rd February 2025 – 5th June 2025",
      description:
        " Taught Python programming and MongoDB to undergraduate students with emphasis on data and querying. Delivered hands-on MongoDB sessions covering schema design and CRUD operations. Mentored academic mini-projects focused on full-stack web applications and Machine learning, emphasizing RESTful APIs and data-driven architectures." ,
    },

    {
    college: "Vision Computers, Vijayawada",
    role: "Machine Learning Intern",
    duration: "August 2023 – October 2023",
    description:
      "Designed and developed a Voice-Based Smart Prescription System using Python and Google Speech API. Built ML models for symptom–disease classification (132 symptoms, 42 diseases) achieving 98.5% performance. Developed a Tkinter dashboard reducing manual data processing time by 50%.",
  },
  ];

  return (
    <section id="experience" className="section experience-section">
      <h2>Experience</h2>
      <div className="experience-grid">
        {experiences.map((exp, index) => (
          <div key={index} className="experience-card">
            <h3>{exp.role}</h3>
            <h4>{exp.college}</h4>
            <p className="duration">{exp.duration}</p>
            <p>{exp.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
