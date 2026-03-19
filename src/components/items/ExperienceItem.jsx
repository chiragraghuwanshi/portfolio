const ExperienceItem = ({ role, company, duration, description }) => {
  return (
    <div className="experience-card">

      <div className="experience-role">{role}</div>

      <div className="experience-company">{company}</div>

      <div className="experience-duration">{duration}</div>

      <div className="experience-description">{description}</div>

    </div>
  );
};

export default ExperienceItem;