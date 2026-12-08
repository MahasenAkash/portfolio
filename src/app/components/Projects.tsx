import projects from "../data/projects";

const Projects = () => {
    return (
        <section
            id="projects"
            className="bg-slate-900 text-white py-20 px-6"
        >
            <div className="max-w-6xl mx-auto">

                <h2 className="text-3xl font-bold text-center mb-4">
                    My Projects
                </h2>

                <p className="text-slate-400 text-center mb-12">
                    Some of the projects I have worked on.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                    {projects.map((project) => (

                        <div
                            key={project.title}
                            className="bg-slate-950 border border-slate-800 rounded-xl p-6 hover:border-blue-400 transition"
                        >

                            <h3 className="text-xl font-bold mb-3">
                                {project.title}
                            </h3>

                            <p className="text-slate-400 text-sm leading-relaxed mb-5">
                                {project.description}
                            </p>

                            <div className="flex flex-wrap gap-2 mb-6">

                                {project.technologies.map((tech) => (
                                    <span
                                        key={tech}
                                        className="bg-slate-800 text-blue-300 px-3 py-1 rounded-md text-xs"
                                    >
                                        {tech}
                                    </span>
                                ))}

                            </div>

                            <div className="flex flex-wrap gap-3">

                                {project.links.map((link) => (
                                    <a
                                        key={link.name}
                                        href={link.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-sm text-blue-400 hover:text-blue-300 transition"
                                    >
                                        {link.name} ↗
                                    </a>
                                ))}

                            </div>

                        </div>

                    ))}

                </div>

            </div>
        </section>
    );
};

export default Projects;