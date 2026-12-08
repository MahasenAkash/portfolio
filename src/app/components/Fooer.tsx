const Footer = () => {
    return (
        <footer className="bg-slate-950 border-t border-slate-800 text-slate-400 py-8 px-6">

            <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">

                <p className="text-sm">
                    © {new Date().getFullYear()} Akash Vidanage.
                    All rights reserved.
                </p>

                <div className="flex gap-6 text-sm">

                    <a
                        href="https://github.com/MahasenAkash"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-white transition"
                    >
                        GitHub
                    </a>

                    <a
                        href="YOUR_LINKEDIN_PROFILE_URL"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-white transition"
                    >
                        LinkedIn
                    </a>

                    <a
                        href="#about"
                        className="hover:text-white transition"
                    >
                        About
                    </a>

                </div>

            </div>

        </footer>
    );
};

export default Footer;