const Contact = () => {
    return (
        <section
            id="contact"
            className="bg-slate-950 text-white py-20 px-6"
        >
            <div className="max-w-4xl mx-auto text-center">

                <h2 className="text-3xl font-bold mb-4">
                    Get In Touch
                </h2>

                <p className="text-slate-400 max-w-xl mx-auto mb-8 leading-relaxed">
                    I'm always interested in exploring new opportunities,
                    collaborating on projects, and connecting with people
                    in the technology industry. Feel free to reach out!
                </p>

                <div className="flex flex-wrap justify-center gap-4">

                    <a
                        href="mailto:your-mahasenakash4@gmail.com"
                        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl transition"
                    >
                        Email Me
                    </a>

                    <a
                        href="https://github.com/MahasenAkash"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="border border-slate-700 hover:bg-slate-800 px-6 py-3 rounded-xl transition"
                    >
                        GitHub
                    </a>

                    <a
                        href="https://www.linkedin.com/in/akash-vidanage-131761363/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="border border-slate-700 hover:bg-slate-800 px-6 py-3 rounded-xl transition"
                    >
                        LinkedIn
                    </a>

                </div>

            </div>
        </section>
    );
};

export default Contact;