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
    const containerRef = useRef(null);

    const images = [
        { src: '/project-1.jpg', t: 25, l: 0, w: 48, speed: 0.15, side: -1 }, // Kitchen (Large Left)
        { src: '/about-interior.jpg', t: 0, r: 0, w: 32, speed: -0.1, side: 1 }, // Blue Chair (Top Right)
        { src: '/project-2.jpg', t: 22, l: 50, w: 14, speed: 0.25, side: 0 }, // Faucet (Center)
        { src: '/project-4.jpg', t: 50, r: 0, w: 45, speed: -0.05, side: 1 }, // Lamps (Bottom Right)
    ];

    useEffect(() => {
        let frameId;

        const update = () => {
            if (!containerRef.current) return;
            const rect = containerRef.current.getBoundingClientRect();
            const viewportHeight = window.innerHeight;

            // Progress is 0 when container is below viewport, 1 when it's mostly in view
            const startPoint = viewportHeight;
            const endPoint = -rect.height * 0.2;
            const progress = Math.max(0, Math.min(1, (startPoint - rect.top) / (startPoint - endPoint)));

            const imgEls = containerRef.current.querySelectorAll('.parallax-img');
            imgEls.forEach((el, i) => {
                const cfg = images[i];
                // Vertical Parallax: Images move at different vertical speeds
                const y = (1 - progress) * 600 * cfg.speed;
                // Horizontal Join: Images slide in from their respective sides
                const x = (1 - progress) * 200 * cfg.side;

                el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
                // Smooth fade in as they join
                el.style.opacity = Math.max(0, Math.min(1, progress * 4));
            });

            frameId = requestAnimationFrame(update);
        };

        window.addEventListener('scroll', update, { passive: true });
        update();

        return () => {
            window.removeEventListener('scroll', update);
            cancelAnimationFrame(frameId);
        };
    }, []);

    return (
        <section id="about" className="py-64 bg-background relative z-10 overflow-hidden">
            <div className="container mx-auto px-8">
                {/* Headline Section */}
                <div className="max-w-4xl mb-48 reveal-hidden">
                    <div className="flex flex-wrap gap-16 mb-20">
                        <AnimatedStat end={29} label="YEARS" />
                        <AnimatedStat end={30} suffix="+" label="BRANDS" />
                    </div>

                    <p className="text-4xl md:text-6xl font-serif font-light leading-tight text-foreground mb-12 italic">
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

                {/* Parallax Joining Container */}
                <div ref={containerRef} className="relative h-[900px] w-full mt-20">
                    {images.map((img, i) => (
                        <div
                            key={i}
                            className="parallax-img absolute shadow-2xl overflow-hidden will-change-transform"
                            style={{
                                top: `${img.t}%`,
                                [img.l !== undefined ? 'left' : 'right']: `${img.l ?? img.r}%`,
                                width: `${img.w}%`,
                                opacity: 0
                            }}
                        >
                            <img
                                src={img.src}
                                alt=""
                                className="w-full h-full object-cover grayscale-[0.3] hover:grayscale-0 transition-all duration-1000"
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default About;
