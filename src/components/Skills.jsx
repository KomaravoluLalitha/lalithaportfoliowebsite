import React from "react";
import { 
  FaHtml5, FaCss3Alt, FaBootstrap, FaJs, FaReact, FaNodeJs, 
  FaDatabase, FaGitAlt, FaPython 
} from "react-icons/fa";
import { 
   SiExpress, SiVercel,  SiMysql
} from "react-icons/si";

import { 
  MdAnalytics 
} from "react-icons/md";

import { 
  GiArtificialIntelligence 
} from "react-icons/gi";

function Skills() {
  const skills = [
    { name: "HTML", icon: <FaHtml5 color="#E44D26" /> },
    { name: "CSS", icon: <FaCss3Alt color="#264DE4" /> },
    { name: "Bootstrap", icon: <FaBootstrap color="#7952B3" /> },
    { name: "JavaScript", icon: <FaJs color="#F7DF1E" /> },
    { name: "React", icon: <FaReact color="#61DAFB" /> },
    { name: "Node.js", icon: <FaNodeJs color="#6cc24a" /> },
    { name: "Express", icon: <SiExpress color="#333" /> },
    { name: "Python", icon: <FaPython color="#3776AB" /> },
    { name: "SQL", icon: <FaDatabase color="#00758F" /> },
    { name: "MySQL", icon: <SiMysql color="#00758F" /> },
    { name: "Data Analysis", icon: <MdAnalytics color="#00A86B" /> },
    { name: "Machine Learning", icon: <GiArtificialIntelligence color="#FF6F00" /> },
    { name: "Git", icon: <FaGitAlt color="#F1502F" /> },
    { name: "Vercel", icon: <SiVercel color="#000" /> },
    
  ];

  return (
    <section id="skills" className="section skills-section">
      <h2>Technical Skills</h2>
      {/* <p>
        
      </p> */}
      <div className="skills-grid">
        {skills.map((skill, index) => (
          <div key={index} className="skill-card">
            <div className="skill-icon">{skill.icon}</div>
            <p>{skill.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
