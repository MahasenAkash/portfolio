import { Mail } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
const Contact = () => {
    return (
        <section
            id="contact"
            className="bg-[#1b1c1a] px-6 py-20 text-[#f2f1ec] md:py-24"
        >
            <div className="max-w-4xl mx-auto text-center">

                <h2 className="section-title mb-4 text-3xl font-bold md:text-4xl">
                    Get In Touch
                </h2>

                <p className="section-lead mx-auto mb-8 max-w-xl leading-relaxed">
                    I&apos;m always interested in exploring new opportunities,
                    collaborating on projects, and connecting with people
                    in the technology industry. Feel free to reach out!
                </p>

                <div className="flex flex-wrap justify-center gap-4">

                <a
                    href="mailto:your-mahasenakash4@gmail.com"
                    className="flex items-center gap-2 rounded-md bg-[#c3cf9f] px-6 py-3 font-semibold text-[#20211f] transition hover:bg-[#d2ddb3]"
                >
                    <Mail size={18} />
                    Email Me
                </a>

                <a
                    href="https://github.com/MahasenAkash"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 rounded-md border border-[#51534b] px-6 py-3 transition hover:bg-[#2d2f2a]"
                >
                    <FaGithub size={18} />
                    GitHub
                </a>

                <a
                    href="https://www.linkedin.com/in/akash-vidanage-131761363/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 rounded-md border border-[#51534b] px-6 py-3 transition hover:bg-[#2d2f2a]"
                >
                    <FaLinkedinIn size={18} />
                    LinkedIn
                </a>

            </div>
            </div>
        </section>
    );
};

export default Contact;