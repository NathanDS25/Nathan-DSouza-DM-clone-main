import { useEffect, useRef } from 'react';
import { ChevronDown } from 'lucide-react';

const Hero = () => {
    const parallaxRef = useRef(null);
    const contentRef = useRef(null);

    useEffect(() => {
        const handleScroll = () => {
            if (parallaxRef.current) {
                const scrolled = window.scrollY;
                // Dramatic vertical parallax + subtle scale zoom
                parallaxRef.current.style.transform = `translateY(${scrolled * 0.6}px) scale(${1 + scrolled * 0.0003})`;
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

    const collections = [
        { text: 'Purified', style: 'font-serif italic text-2xl tracking-normal' },
        { text: 'LUXE', style: 'font-sans text-[10px] md:text-xs tracking-[0.3em] font-light uppercase' },
        { text: 'advice &\nselection', style: 'font-sans text-[10px] md:text-xs tracking-[0.3em] font-light uppercase whitespace-pre-line' },
        { text: 'LIBRARY', style: 'font-sans text-[10px] md:text-xs tracking-[0.3em] font-light uppercase' },
        { text: 'INVENTORY', style: 'font-sans text-[10px] md:text-xs tracking-[0.3em] font-light uppercase' },
    ];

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
            <div className="absolute inset-0 bg-charcoal/30"></div>

            {/* Content */}
            <div
                ref={contentRef}
                className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6 will-change-transform"
            >
                <h1 className="text-4xl md:text-8xl font-light text-warm-white font-serif italic mb-8 animate-[fadeIn_2s_ease-out_forwards]">
                    The finest in every sense
                </h1>
                <div className="w-24 h-[1px] bg-gold/50 animate-[maskReveal_2s_ease-in-out_forwards]"></div>
            </div>

            {/* Collections Bar */}
            <div className="absolute bottom-0 left-0 right-0 z-20">
                <div className="border-t border-warm-white/20">
                    <div className="text-center py-6">
                        <p className="text-[10px] text-warm-white/60 tracking-[0.4em] uppercase font-sans">Product Collections</p>
                    </div>
                </div>
                <div className="flex flex-wrap justify-center items-center gap-10 md:gap-20 py-10 px-8 bg-gradient-to-t from-charcoal/80 to-transparent">
                    {collections.map((item, idx) => (
                        <a
                            key={idx}
                            href="#"
                            className={`text-warm-white/80 hover:text-gold transition-all duration-500 hover:-translate-y-3 transform ${item.style} group relative`}
                        >
                            <span className="relative z-10">{item.text}</span>
                            <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-gold transition-all duration-300 group-hover:w-full"></span>
                        </a>
                    ))}
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-40 left-1/2 -translate-x-1/2 text-warm-white/50 animate-bounce-slow flex flex-col items-center gap-2">
                <span className="text-[10px] tracking-[0.3em] uppercase opacity-50">Scroll</span>
                <ChevronDown size={24} strokeWidth={1} />
            </div>
        </section>
    );
};

export default Hero;
