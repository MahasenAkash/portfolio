const Navbar = () => {
    return (
        <header className="fixed top-0 left-0 w-full z-50 bg-slate-950 border-b border-slate-800">
            <nav className="max-w-6xl mx-auto flex items-center justify-between h-16 px-6">

                <h1 className="text-xl font-bold text-white">
                    Akash.dev
                </h1>

                <div className="flex gap-6 text-slate-400">
                    <a href="#about" className="hover:text-white cursor-pointer">
                        About
                    </a>

                    <a href="#skills" className="hover:text-white cursor-pointer">
                        Skills
                    </a>

                    <a href="#projects" className="hover:text-white cursor-pointer">
                        Projects
                    </a>

                    <a href="#contact" className="hover:text-white cursor-pointer">
                        Contact
                    </a>
                </div>

            </nav>
        </header>
    );
};

export default Navbar;