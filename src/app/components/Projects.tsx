import Image from "next/image";
import projects from "../data/projects";

import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";

const Projects = () => {
    return (
        <section
            id="projects"
            className="bg-[#222320] px-6 py-20 text-[#f2f1ec] md:py-24"
        >

            <div className="max-w-6xl mx-auto">

                <h2 className="section-title mb-4 text-center text-3xl font-bold md:text-4xl">
                    My Projects
                </h2>

                <p className="section-lead mb-12 text-center">
                    Some of the projects I have worked on.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

                    {projects.map((project) => (

                        <div
                            key={project.title}
                            className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#3d3f38] bg-[#292a27] text-left transition duration-300 hover:-translate-y-1 hover:border-[#aeb995]"
                        >

                            {/* Project Image */}

                            <div className="relative h-48 overflow-hidden">

                                <Image
                                    src={project.image}
                                    alt={`${project.title} project screenshot`}
                                    fill
                                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                    className="object-cover transition duration-500 group-hover:scale-105"
                                />

                            </div>

                            {/* Project Information */}

                            <div className="flex flex-1 flex-col p-6">

                                <h3 className="text-xl font-bold mb-3">
                                    {project.title}
                                </h3>

                                <p className="mb-5 text-sm leading-relaxed text-[#b8b8b0]">
                                    {project.description}
                                </p>

                                {/* Technologies */}

                                <div className="flex flex-wrap gap-2 mb-6">

                                    {project.technologies.map((tech) => (

                                        <span
                                            key={tech}
                                            className="rounded-md bg-[#393b35] px-3 py-1 text-xs text-[#cbd3b2]"
                                        >
                                            {tech}
                                        </span>

                                    ))}

                                </div>

                                {/* Project Links */}

                                <div className="mt-auto flex flex-wrap gap-4">

                                    {project.links.map((link) => (

                                        <a
                                            key={link.name}
                                            href={link.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center gap-2 text-sm text-[#c3cf9f] transition hover:text-white"
                                        >

                                            {link.name === "Live Website" ? (
                                                <ExternalLink size={16} />
                                            ) : (
                                                <FaGithub size={16} />
                                            )}

                                            {link.name}

                                        </a>

                                    ))}

                                </div>

                            </div>

                        </div>

                    ))}

                </div>

            </div>

        </section>
    );
};

export default Projects;