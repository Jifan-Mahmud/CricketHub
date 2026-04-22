import React from 'react';
import bannerMain from '../../../assets/banner-main.png';
import bgShadow from '../../../assets/bg-shadow.png';

const Banner = () => {
    return (
        <section className="relative overflow-hidden bg-gradient-to-br from-purple-700 via-purple-500 to-indigo-600 min-h-[85vh] flex items-center">

            {/* Background Shadow Overlay */}
            <div
                className="absolute inset-0 opacity-30"
                style={{
                    backgroundImage: `url(${bgShadow})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                }}
            />

            {/* Decorative Circles */}
            <div className="absolute top-[-80px] right-[-80px] w-[350px] h-[350px] rounded-full bg-white/10 blur-3xl" />
            <div className="absolute bottom-[-60px] left-[-60px] w-[250px] h-[250px] rounded-full bg-yellow-300/20 blur-2xl" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-10">

                    {/* Text Content */}
                    <div className="flex-1 text-white text-center md:text-left">
                        {/* Badge */}
                        <span className="inline-block bg-yellow-400/20 border border-yellow-300/40 text-yellow-200 text-xs font-semibold px-4 py-1.5 rounded-full mb-5 tracking-widest uppercase">
                            🏏 Live Cricket Auction
                        </span>

                        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-5 drop-shadow-lg">
                            Assemble Your
                            <span className="block text-yellow-300 mt-1">Dream Cricket</span>
                            Team!
                        </h1>

                        <p className="text-white/80 text-base md:text-lg max-w-md leading-relaxed mb-8">
                            Browse top cricket players, check their stats, and build your ultimate squad — all within your budget. Let the bidding begin!
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                            <a
                                href="#players"
                                className="bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-bold px-8 py-3.5 rounded-full shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-yellow-400/40 text-sm"
                            >
                                🏏 Build Your Team
                            </a>
                            <a
                                href="#"
                                className="border-2 border-white/40 hover:border-white text-white font-semibold px-8 py-3.5 rounded-full transition-all duration-300 hover:bg-white/10 text-sm"
                            >
                                View Players
                            </a>
                        </div>

                        {/* Stats Row */}
                        <div className="flex gap-8 mt-10 justify-center md:justify-start">
                            <div>
                                <p className="text-2xl font-extrabold text-yellow-300">500+</p>
                                <p className="text-white/70 text-xs mt-0.5">Players</p>
                            </div>
                            <div className="border-l border-white/20 pl-8">
                                <p className="text-2xl font-extrabold text-yellow-300">50+</p>
                                <p className="text-white/70 text-xs mt-0.5">Countries</p>
                            </div>
                            <div className="border-l border-white/20 pl-8">
                                <p className="text-2xl font-extrabold text-yellow-300">10K+</p>
                                <p className="text-white/70 text-xs mt-0.5">Teams Built</p>
                            </div>
                        </div>
                    </div>

                    {/* Banner Image */}
                    <div className="flex-1 flex justify-center md:justify-end relative">
                        <div className="relative w-[280px] md:w-[420px]">
                            {/* Glowing ring */}
                            <div className="absolute inset-0 rounded-full bg-yellow-300/20 blur-3xl scale-110" />
                            <img
                                src={bannerMain}
                                alt="Cricket Player"
                                className="relative z-10 w-full h-auto drop-shadow-2xl animate-[float_4s_ease-in-out_infinite]"
                            />
                        </div>
                    </div>

                </div>
            </div>

            {/* Bottom Wave */}
            <div className="absolute bottom-0 left-0 right-0">
                <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
                    <path
                        d="M0 40C240 80 480 0 720 40C960 80 1200 0 1440 40V80H0V40Z"
                        fill="white"
                        fillOpacity="1"
                    />
                </svg>
            </div>
        </section>
    );
};

export default Banner;