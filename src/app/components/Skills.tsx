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
        <section id="skills" className="bg-slate-950 text-white py-20 px-6">

            <div className="max-w-6xl mx-auto">

                <h2 className="text-3xl font-bold text-center mb-4">
                    Technical Skills
                </h2>

                <p className="text-slate-400 text-center mb-12">
                    Technologies and tools I use to build applications.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                    {skillCategories.map((category) => (
                        <div
                            key={category.title}
                            className="bg-slate-900 border border-slate-800 rounded-xl p-6 hover:border-blue-400 transition"
                        >

                            <h3 className="text-xl font-semibold mb-4 text-blue-400">
                                {category.title}
                            </h3>

                            <div className="flex flex-wrap gap-3">

                                {category.skills.map((skill) => (
                                    <span
                                        key={skill}
                                        className="bg-slate-800 text-slate-300 px-4 py-2 rounded-lg text-sm"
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