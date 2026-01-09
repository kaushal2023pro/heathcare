"use client";
import Image from "next/image";

const Hero = () => {
    return (
        <section className="bg-[#E0F7FA] w-full py-16 px-6 md:px-12 lg:px-24 flex flex-col md:flex-row items-center justify-between overflow-hidden relative">
            {/* Left Content */}
            <div className="w-full md:w-1/2 flex flex-col items-start space-y-6 z-10">
                <h1 className="text-4xl md:text-5xl lg:text-[3.5rem] font-bold leading-tight text-gray-800">
                    Comprehensive <span className="text-[#009ca6]">Health</span> <br />
                    & <span className="text-[#009ca6]">Wellness Packages</span>
                </h1>

                <h2 className="text-xl md:text-2xl font-semibold text-gray-700">
                    For Individuals, Families, and Corporates
                </h2>

                <p className="text-gray-600 text-base md:text-lg leading-relaxed max-w-xl">
                    At Myewacare, we offer a range of pre-curated and customizable health check-up packages designed by certified doctors to suit different needs, age groups, and budgets.
                </p>

                <button className="bg-[#009ca6] hover:bg-[#00858e] text-white px-8 py-3 rounded-full text-base font-bold transition-colors cursor-pointer shadow-lg mt-4">
                    Book a Package
                </button>
            </div>

            {/* Right Content - Illustration */}
            <div className="w-full md:w-1/2 flex justify-center md:justify-end mt-12 md:mt-0 relative z-10">
                <div className="relative w-full max-w-lg aspect-square md:aspect-auto md:h-[500px]">
                    <Image
                        src="/assets/hero-illustration.png"
                        alt="Health and Wellness Illustration"
                        fill
                        className="object-contain"
                        priority
                    />
                </div>
            </div>

            {/* Background Decorative Elements (Optional, based on style) */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#B2EBF2] rounded-full filter blur-3xl opacity-50 -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
        </section>
    );
};

export default Hero;
