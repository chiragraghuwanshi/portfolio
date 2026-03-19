const SkillCategory = ({ title, children }) => {
  return (
    <div className="skill-category">

      <div className="skill-category-title">
        {title}
      </div>

      <div className="skill-category-content">
        {children}
      </div>

    </div>
  );
};

export default SkillCategory;