import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
    ChristmasTreeIcon,
    FourPointStar,
    SantaClausIcon,
} from '@/components/ChristmasCelebration';

// Local images
import banner1 from '@/assets/aw-banner-1.jpg';
import banner2 from '@/assets/aw-banner-2.jpg';
import banner3 from '@/assets/aw-banner-3.jpg';

export default function Hero() {
    const [currentSlide, setCurrentSlide] = useState(0);

    const slides = [
        { image: banner1, headline: 'Premium Roofing Solutions' },
        { image: banner2, headline: 'Expert Leak Repair' },
        { image: banner3, headline: 'Trusted Surrey Roofers' },
    ];

    // Auto slide
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 5000);

        return () => clearInterval(interval);
    }, [slides.length]);

    return (
        <section
            className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center overflow-hidden"
        >
            {/* Background slider with CSS cross-fade for instant LCP */}
            <div className="absolute inset-0 z-0 overflow-hidden">
                {slides.map((slide, index) => (
                    <div
                        key={index}
                        className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                            currentSlide === index ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                        }`}
                    >
                        <Image
                            src={slide.image}
                            alt={slide.headline}
                            fill
                            priority={index === 0}
                            loading={index === 0 ? "eager" : "lazy"}
                            quality={75}
                            sizes="(max-width: 768px) 100vw, 100vw"
                            className="object-cover object-center"
                        />
                    </div>
                ))}

                <div className="absolute inset-0 bg-gradient-to-b from-dark-900/60 via-black/40 to-primary-900/55 z-20 pointer-events-none" />
            </div>

            {/* Festive Santa & Christmas Tree On-Screen Props */}
            <div
                aria-hidden="true"
                className="christmas-active pointer-events-none absolute bottom-3 left-3 sm:left-8 lg:left-14 z-20 select-none drop-shadow-[0_8px_18px_rgba(0,0,0,0.5)]"
            >
                <FourPointStar
                    size={16}
                    className="christmas-sky-star absolute -top-3 left-2"
                    style={{ '--star-duration': '3.4s', '--star-delay': '0.1s' }}
                />
                <SantaClausIcon className="w-20 h-20 sm:w-28 sm:h-28 lg:w-32 lg:h-32" />
            </div>

            <div
                aria-hidden="true"
                className="christmas-active pointer-events-none absolute bottom-3 right-3 sm:right-8 lg:right-14 z-20 select-none drop-shadow-[0_8px_18px_rgba(0,0,0,0.5)]"
            >
                <FourPointStar
                    size={18}
                    className="christmas-sky-star absolute -top-3 right-3"
                    style={{ '--star-duration': '3.9s', '--star-delay': '0.6s' }}
                />
                <ChristmasTreeIcon className="w-24 h-24 sm:w-32 sm:h-32 lg:w-36 lg:h-36" />
            </div>

            {/* Content */}
            <div className="relative z-30 text-center px-4 max-w-4xl mx-auto text-white">
                <div className="mb-4 flex justify-center">
                    <span className="inline-flex items-center gap-2 rounded-full bg-accent-600/85 border border-amber-300/60 px-4 py-1.5 text-xs sm:text-sm font-semibold uppercase tracking-wider text-amber-100 shadow-lg backdrop-blur-sm">
                        <span aria-hidden="true">🎄</span>
                        Merry Christmas &amp; Happy Holidays
                        <span aria-hidden="true">❄️</span>
                    </span>
                </div>
                <div className="mb-6">
                    <p className="text-sm sm:text-base md:text-lg font-semibold uppercase tracking-widest text-amber-200 mb-2">
                        Mainstreet Roofing Ltd
                    </p>
                    <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-3">
                        Roofing Contractor in Surrey, BC
                    </h1>
                    <p className="text-amber-300 text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold min-h-[1.3em] transition-all duration-500">
                        {slides[currentSlide].headline}
                    </p>
                </div>

                {/* CTA Button */}
                <div className="mt-8 flex justify-center">
                    <Link
                        href="/contact"
                        className="bg-accent-600 hover:bg-accent-700 border border-amber-300/40 text-white text-base sm:text-lg font-semibold px-8 py-4 rounded-lg shadow-xl transition-transform duration-300 hover:scale-105"
                    >
                        Our Solution
                    </Link>
                </div>
            </div>
        </section>
    );
}
