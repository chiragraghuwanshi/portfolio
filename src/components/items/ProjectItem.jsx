const ProjectItem = ({ title, tech, description }) => {
  return (
    <div className="project-card">

      <div className="project-title">{title}</div>

      <div className="project-tech">{tech}</div>

      <div className="project-description">{description}</div>

    </div>
  );
};

export default ProjectItem;