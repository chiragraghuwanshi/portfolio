import SkillCategory from "../items/SkillCategory";
import SkillItem from "../items/SkillItem";

const SkillsContext = () => {
  return (
    <div className="context-container">

      <h2 className="context-title">Skills</h2>

      <div className="skills-grid">

      <SkillCategory title="Programming Languages">
        <SkillItem name="C++" />
        <SkillItem name="Python" />
        <SkillItem name="JavaScript" />
       
      </SkillCategory>

      <SkillCategory title="Frontend">
        <SkillItem name="React" />
        <SkillItem name="Three.js" />
        <SkillItem name="HTML/CSS" />
      </SkillCategory>

      <SkillCategory title="DevOps">
        <SkillItem name="Docker" />
        <SkillItem name="Podman" />
        <SkillItem name="Kubernetes" />
      </SkillCategory>

      <SkillCategory title="CI/CD">
        <SkillItem name="GitLab Pipelines" />
        <SkillItem name="GitHub Actions" />
      </SkillCategory>

      <SkillCategory title="Backend">
        <SkillItem name="Node.js" />
        <SkillItem name="REST APIs" />
      </SkillCategory>

      <SkillCategory title="Testing">
        <SkillItem name="Postman" />
        <SkillItem name="API Testing" />
      </SkillCategory>

      <SkillCategory title="Systems">
        <SkillItem name="Linux" />
        <SkillItem name="Parallel Programming" />
      </SkillCategory>
      <SkillCategory title="CI/CD">
        <SkillItem name="GitLab Pipelines" />
        <SkillItem name="GitHub Actions" />
      </SkillCategory>

      <SkillCategory title="Backend">
        <SkillItem name="Node.js" />
        <SkillItem name="REST APIs" />
      </SkillCategory>

      <SkillCategory title="Testing">
        <SkillItem name="Postman" />
        <SkillItem name="API Testing" />
      </SkillCategory>

      <SkillCategory title="Systems">
        <SkillItem name="Linux" />
        <SkillItem name="Parallel Programming" />
      </SkillCategory>


  <SkillCategory title="Systems">
        <SkillItem name="Linux" />
        <SkillItem name="Parallel Programming" />
      </SkillCategory>

<SkillCategory title="Backend">
        <SkillItem name="Node.js" />
        <SkillItem name="REST APIs" />
      </SkillCategory>

      <SkillCategory title="Testing">
        <SkillItem name="Postman" />
        <SkillItem name="API Testing" />
      </SkillCategory>

      <SkillCategory title="Systems">
        <SkillItem name="Linux" />
        <SkillItem name="Parallel Programming" />
      </SkillCategory>


  <SkillCategory title="Systems">
        <SkillItem name="Linux" />
        <SkillItem name="Parallel Programming" />
      </SkillCategory>

      </div>

    </div>
  );
};

export default SkillsContext;