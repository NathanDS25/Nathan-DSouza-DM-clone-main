import { useState, useEffect, useRef } from 'react';

const AnimatedStat = ({ end, suffix = '', label }) => {
    const [count, setCount] = useState(0);
    const ref = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting) {
                    let start = 0;
                    const duration = 2000;
                    const increment = end / (duration / 16);

                    const timer = setInterval(() => {
                        start += increment;
                        if (start >= end) {
                            setCount(end);
                            clearInterval(timer);
                        } else {
                            setCount(Math.ceil(start));
                        }
                    }, 16);
                    observer.disconnect();
                }
            },
            { threshold: 0.5 }
        );

        if (ref.current) {
            observer.observe(ref.current);
        }

        return () => observer.disconnect();
    }, [end]);

    return (
        <div ref={ref} className="flex items-baseline gap-3">
            <span className="text-6xl md:text-7xl font-serif text-foreground">
                {count}{suffix}
            </span>
            <span className="text-[10px] text-muted-foreground tracking-[0.3em] font-sans font-medium">{label}</span>
        </div>
    );
};

const About = () => {
    const imageRef = useRef(null);

    useEffect(() => {
        const handleScroll = () => {
            if (imageRef.current) {
                const rect = imageRef.current.parentElement.getBoundingClientRect();
                const scrollPercent = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);

                if (scrollPercent >= 0 && scrollPercent <= 1) {
                    // Subtle parallax movement for the image inside its container
                    const move = (scrollPercent - 0.5) * 80; // +/- 40px
                    imageRef.current.style.transform = `translateY(${move}px) scale(1.1)`;
                }
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <section id="about" className="py-32 md:py-48 bg-background relative z-10">
            <div className="container mx-auto px-8 grid grid-cols-1 md:grid-cols-2 gap-20 items-center">

                {/* Left Content */}
                <div className="reveal-hidden">
                    <div className="flex flex-wrap gap-16 mb-20">
                        <AnimatedStat end={29} label="YEARS" />
                        <AnimatedStat end={30} suffix="+" label="BRANDS" />
                    </div>

                    <p className="text-3xl md:text-5xl font-serif font-light leading-tight text-foreground mb-16 italic">
                        "Our expertise is to cater every bit of fulfillment and to create sumptuous delights to your luxury home living."
                    </p>

                    <a href="#" className="group inline-flex items-center gap-4 text-[10px] text-foreground tracking-[0.4em] font-sans font-semibold uppercase">
                        <span className="relative">
                            ABOUT DM HOME
                            <span className="absolute -bottom-2 left-0 w-full h-[1px] bg-foreground origin-right transition-transform duration-500 scale-x-100 group-hover:scale-x-0"></span>
                            <span className="absolute -bottom-2 left-0 w-full h-[1px] bg-gold origin-left transition-transform duration-500 scale-x-0 group-hover:scale-x-100"></span>
                        </span>
                    </a>
                </div>

                {/* Right Image with Inner Parallax */}
                <div className="relative overflow-hidden aspect-[4/5] md:aspect-square group rounded-sm shadow-2xl">
                    <img
                        ref={imageRef}
                        src="/about-interior.jpg"
                        alt="Interior"
                        className="absolute -top-[10%] left-0 w-full h-[120%] object-cover transition-transform duration-300 ease-out will-change-transform"
                    />
                    <div className="absolute inset-0 border-[20px] border-background/10 pointer-events-none group-hover:border-background/5 transition-all duration-700"></div>
                </div>

            </div>
        </section>
    );
};

export default About;
