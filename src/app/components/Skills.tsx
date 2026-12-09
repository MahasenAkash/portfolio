const skillCategories = [
    {
        title: "Programming Languages",
        skills: ["JavaScript", "TypeScript", "Python", "Java"]
    },
    {
        title: "Frontend Development",
        skills: ["React.js", "Next.js", "HTML", "CSS", "Tailwind CSS"]
    },
    {
        title: "Backend Development",
        skills: ["Node.js", "Express.js", "REST APIs"]
    },
    {
        title: "Tools & Technologies",
        skills: ["Git", "GitHub", "VS Code", "Postman"]
    }
];

const Skills = () => {
    return (
        <section id="skills" className="bg-[#1b1c1a] px-6 py-20 text-[#f2f1ec] md:py-24">

            <div className="max-w-6xl mx-auto">

                <h2 className="section-title mb-4 text-center text-3xl font-bold md:text-4xl">
                    Technical Skills
                </h2>

                <p className="section-lead mb-12 text-center">
                    Technologies and tools I use to build applications.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                    {skillCategories.map((category) => (
                        <div
                            key={category.title}
                            className="rounded-xl border border-[#3d3f38] bg-[#252623] p-6 transition hover:border-[#aeb995]"
                        >

                            <h3 className="mb-4 text-xl font-semibold text-[#c3cf9f]">
                                {category.title}
                            </h3>

                            <div className="flex flex-wrap gap-3">

                                {category.skills.map((skill) => (
                                    <span
                                        key={skill}
                                        className="rounded-md bg-[#363832] px-4 py-2 text-sm text-[#d5d5cd]"
                                    >
                                        {skill}
                                    </span>
                                ))}

                            </div>

                        </div>
                    ))}

                </div>

            </div>

        </section>
    );
};

export default Skills;