import ExperienceItem from "../items/ExperienceItem";

const ExperienceContext = () => {
  return (
    <div className="context-container">

        <h2 className="context-title">
          Experience
        </h2>

      <div className="experience-grid">

        <ExperienceItem
          role="Software Engineering Intern"
          company="Example Startup"
          duration="May 2024 – Aug 2024"
          description="Worked on CI/CD pipelines and backend services."
        />

        <ExperienceItem
          role="Backend Developer"
          company="Open Source"
          duration="2023 – Present"
          description="Developing scalable REST APIs."
        />

        <ExperienceItem
          role="Systems Programming"
          company="University Projects"
          duration="2022 – 2023"
          description="Built parallel computing tools."
        />

        <ExperienceItem
          role="DevOps Engineer"
          company="Personal Projects"
          duration="2023 – Present"
          description="Containerized services using Docker and Kubernetes."
        />

      </div>

    </div>
  );
};

export default ExperienceContext;