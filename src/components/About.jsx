import React from "react";
import "./About.css";

function About() {
  return (
    <section id="about" className="section about-section">
      <h2>About Me</h2>

      {/* MAIN PROFILE PIC */}
      <img
        src="./profile.png"
        alt="Lalitha"
        className="about-profile"
      />

      {/* ABOUT TEXT */}
      <div className="about-text">
        I’m a passionate Software Engineer specializing in MERN stack development and data analytics. 
        I enjoy building scalable full-stack web applications and transforming complex data into actionable
        insights that drive meaningful decisions.
        <br /><br />

        With hands-on experience in React, Node.js, Express, MongoDB, Python, and Power BI,
         I have developed real-world projects ranging from eCommerce platforms and 
         blogging systems to AI-driven predictive models and business analytics dashboards.
        <br /><br />

        Beyond coding, I have a deep interest in problem-solving, system
        architecture, and performance optimization. I enjoy collaborating with
        teams, following best practices in Git and agile development, and
        continuously learning new technologies.
      </div>

      

      
    </section>
  );
}

export default About;
