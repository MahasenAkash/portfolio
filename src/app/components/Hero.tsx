import Image from "next/image";
const Hero = () => {
    return (
        <section id="hero" className="hero-backdrop flex min-h-screen items-center justify-center px-6 pb-16 pt-28 text-[#f2f1ec]">
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-12">

    {/* Left Side */}

    <div className="mx-auto max-w-xl text-center md:mx-0 md:max-w-none md:text-left space-y-5">

        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#c3cf9f]">
            Hello, I&apos;m
        </p>

        <h1 className="text-5xl font-bold tracking-tight text-[#f2f1ec] text-balance md:text-7xl">
            Akash Vidanage
        </h1>

        <h2 className="text-xl font-medium text-[#d0d0c8]">
            Computer Science Student
        </h2>

        <p className="mx-auto max-w-xl leading-relaxed text-[#b8b8b0] md:mx-0">
            I&apos;m a Computer Science undergraduate at Uva Wellassa University, passionate about Software Engineering, Application Development, and exploring emerging technologies. Driven by curiosity, problem-solving, and a commitment to continuous learning and building impactful software solutions.
        </p>

        <div className="flex flex-wrap justify-center md:justify-start gap-4">

            <a
                href="https://github.com/MahasenAkash"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md bg-[#c3cf9f] px-6 py-3 font-semibold text-[#20211f] transition hover:bg-[#d2ddb3]"
            >
                GitHub
            </a>

            <a
                href="#projects"
                className="rounded-md border border-[#51534b] px-6 py-3 font-semibold text-[#f2f1ec] transition hover:bg-white/10"
            >
                View Projects
            </a>

            <a
                href="/projects/Akash-Vidanage-CV.pdf"
                download
                className="rounded-md border border-[#51534b] px-6 py-3 font-semibold text-[#f2f1ec] transition hover:bg-white/10"
            >
                Download CV
            </a>

        </div>

    </div>

    {/* Right Side */}

    <div className="flex justify-center">

        <div className="hero-portrait-frame relative aspect-[0.925] w-64 overflow-hidden rounded-2xl border border-[#c3cf9f]/40 bg-[#20211f] md:w-[22rem]">

            <Image
                src="/projects/profile-dark.png"
                alt="Akash Vidanage"
                fill
                priority
                sizes="(max-width: 768px) 256px, 320px"
                className="object-cover object-top"
            />
        </div>

    </div>

</div>
        </section>
    );
};

export default Hero;