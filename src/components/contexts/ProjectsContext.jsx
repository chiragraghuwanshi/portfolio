import ProjectItem from "../items/ProjectItem";

const ProjectsContext = () => {
    return (
        <div className="context-container">

            <h2 className="context-title">
                Projects
            </h2>


            <div className="projects-grid">

                <ProjectItem
                    title="AI Portfolio Generator"
                    tech="React • Node • OpenAI"
                    description="Built a system that generates portfolio websites using AI prompts."
                />

                <ProjectItem
                    title="Parallel Processing Engine"
                    tech="C++ • OpenMP"
                    description="Optimized multi-threaded processing for large scale computation."
                />

                <ProjectItem
                    title="DevOps Pipeline System"
                    tech="Docker • GitLab CI"
                    description="Automated CI/CD pipelines for scalable deployment."
                />

                <ProjectItem
                    title="3D Portfolio Website"
                    tech="React • Three.js"
                    description="Interactive 3D portfolio with animations and dynamic UI."
                />

            </div>

        </div>
    );
};

export default ProjectsContext;