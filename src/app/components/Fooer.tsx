const Footer = () => {
    return (
        <footer className="border-t border-[#393b36] bg-[#191a18] px-6 py-8 text-[#aaa99f]">

            <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">

                <p className="text-center text-sm md:text-left">
                    © {new Date().getFullYear()} Akash Vidanage.
                    All rights reserved.
                </p>

                <div className="flex justify-center gap-6 text-center text-sm md:justify-end">

                    <a
                        href="https://github.com/MahasenAkash"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition hover:text-[#c3cf9f]"
                    >
                        GitHub
                    </a>

                    <a
                        href="https://www.linkedin.com/in/akash-vidanage-131761363/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition hover:text-[#c3cf9f]"
                    >
                        LinkedIn
                    </a>

                    <a
                        href="#about"
                        className="transition hover:text-[#c3cf9f]"
                    >
                        About
                    </a>

                </div>

            </div>

        </footer>
    );
};

export default Footer;