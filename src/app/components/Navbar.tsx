"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

const Navbar = () => {

    const [isOpen, setIsOpen] = useState(false);

    const navLinks = [
        { name: "About", href: "#about" },
        { name: "Skills", href: "#skills" },
        { name: "Projects", href: "#projects" },
        { name: "Contact", href: "#contact" }
    ];

    return (
        <header className="fixed top-0 left-0 w-full z-50 bg-[#191a18]/95 backdrop-blur-lg border-b border-[#393b36]">

            <nav className="max-w-6xl mx-auto flex items-center justify-between h-16 px-6">

                {/* Logo */}

                <a href="#hero" aria-label="Akash Vidanage home" className="flex items-center gap-3 text-white">
                    <span className="grid size-9 place-items-center border border-[#c3cf9f] text-xs font-bold tracking-wider text-[#c3cf9f]">
                        AV
                    </span>
                    <span className="text-sm font-bold tracking-[0.2em]">
                        AKASH V.
                    </span>
                </a>

                {/* Desktop Navigation */}

                <div className="hidden md:flex items-center gap-8">

                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-xs font-semibold uppercase tracking-[0.18em] text-[#c7c7c0] transition hover:text-[#c3cf9f]"
                        >
                            {link.name}
                        </a>
                    ))}

                    <a
                        href="#contact"
                        className="border border-[#c3cf9f] px-5 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#c3cf9f] transition hover:bg-[#c3cf9f] hover:text-[#191a18]"
                    >
                        Let&apos;s Talk
                    </a>

                </div>

                {/* Mobile Menu Button */}

                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="md:hidden text-[#c3cf9f]"
                    aria-label={isOpen ? "Close menu" : "Open menu"}
                    aria-expanded={isOpen}
                >
                    {isOpen ? <X size={26} /> : <Menu size={26} />}
                </button>

            </nav>

            {/* Mobile Navigation */}

            {isOpen && (
                <div className="md:hidden border-t border-[#393b36] bg-[#20211f] p-6">

                    <div className="flex flex-col gap-5">

                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                onClick={() => setIsOpen(false)}
                                className="text-xs font-semibold uppercase tracking-[0.18em] text-[#c7c7c0] transition hover:text-[#c3cf9f]"
                            >
                                {link.name}
                            </a>
                        ))}

                    </div>

                </div>
            )}

        </header>
    );
};

export default Navbar;