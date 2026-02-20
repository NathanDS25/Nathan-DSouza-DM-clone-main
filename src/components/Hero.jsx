import { useRef, useEffect } from 'react';

const Hero = () => {
    const parallaxRef = useRef(null);
    const contentRef = useRef(null);

    useEffect(() => {
        const handleScroll = () => {
            if (parallaxRef.current) {
                const scrolled = window.scrollY;
                // Refined vertical parallax + subtle scale zoom
                parallaxRef.current.style.transform = `translateY(${scrolled * 0.3}px) scale(${1 + scrolled * 0.0002})`;
            }

            if (contentRef.current) {
                const scrolled = window.scrollY;
                // Fade out and move up content as we scroll down
                const opacity = 1 - (scrolled / (window.innerHeight * 0.8));
                contentRef.current.style.opacity = Math.max(0, opacity);
                contentRef.current.style.transform = `translateY(${-scrolled * 0.2}px)`;
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);



    return (
        <section className="relative h-[110vh] w-full overflow-hidden">
            {/* Background with Dramatic Parallax */}
            <div
                ref={parallaxRef}
                className="absolute inset-0 bg-cover bg-center will-change-transform"
                style={{
                    backgroundImage: "url('/hero-living-room.jpg')",
                    height: '130%',
                    top: '-15%'
                }}
            ></div>
            <div className="absolute inset-0 bg-charcoal/20"></div>

            {/* Content */}
            <div
                ref={contentRef}
                className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6 will-change-transform"
            >
                <h1 className="text-6xl md:text-9xl text-warm-white font-script mb-8 animate-[fadeIn_2s_auto_forwards] drop-shadow-lg">
                    The finest in every sense
                </h1>
            </div>

            {/* Bottom Label */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-4">
                <p className="text-[10px] text-warm-white tracking-[0.8em] uppercase font-serif font-light opacity-90">
                    PRODUCT COLLECTIONS
                </p>
                <div className="w-16 h-[0.5px] bg-warm-white/30"></div>
            </div>


        </section>
    );
};

export default Hero;
