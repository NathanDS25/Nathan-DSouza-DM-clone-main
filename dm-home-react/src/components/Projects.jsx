import { useState, useEffect, useRef } from 'react';

const ProjectCard = ({ image, title, desc }) => {
    const [tilt, setTilt] = useState({ x: 0, y: 0 });
    const cardRef = useRef(null);

    const handleMouseMove = (e) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (y - centerY) / 15;
        const rotateY = (centerX - x) / 15;

        setTilt({ x: rotateX, y: rotateY });
    };

    const handleMouseLeave = () => {
        setTilt({ x: 0, y: 0 });
    };

    return (
        <div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="flex-shrink-0 w-72 md:w-80 group cursor-pointer perspective-1000"
            style={{
                transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                transition: 'transform 0.1s ease-out'
            }}
        >
            <div className="relative aspect-[4/5] overflow-hidden mb-6 shadow-2xl transition-all duration-500 group-hover:shadow-gold/20">
                <img
                    src={image}
                    alt={title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/20 transition-colors duration-500"></div>
            </div>
            <h3 className="text-sm tracking-[0.15em] text-foreground font-sans font-medium uppercase mb-2 group-hover:text-gold transition-colors">
                {title}
            </h3>
            <p className="text-sm text-muted-foreground font-light leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform translate-y-2 group-hover:translate-y-0">
                {desc}
            </p>
        </div>
    );
};

const Projects = () => {
    const scrollRef = useRef(null);
    const [isHovered, setIsHovered] = useState(false);

    const projects = [
        { title: '749 RESIDENCE', image: '/project-1.jpg', desc: 'Standing as the ultra-high net worth individuals residence of choice.' },
        { title: 'LAVIQ', image: '/project-2.jpg', desc: 'From the first step into the property to the least expected second of an hour.' },
        { title: 'SHAA ASOKE', image: '/project-3.jpg', desc: 'Every eye contact means a thousand words. Every element whispers sophisticated deliberation.' },
        { title: 'TELA THONGLOR', image: '/project-4.jpg', desc: 'Amidst bustling Thonglor comes the ultra-luxury residence meticulously designed.' },
        { title: 'ICONSIAM', image: '/project-1.jpg', desc: 'The newest riverfront phenomenon of Chaophraya River.' },
    ];

    useEffect(() => {
        const carousel = scrollRef.current;
        if (!carousel || isHovered) return;

        const autoScroll = setInterval(() => {
            if (carousel.scrollLeft >= carousel.scrollWidth - carousel.clientWidth - 1) {
                carousel.scrollTo({ left: 0, behavior: 'smooth' });
            } else {
                carousel.scrollBy({ left: 350, behavior: 'smooth' });
            }
        }, 4000);

        return () => clearInterval(autoScroll);
    }, [isHovered]);

    return (
        <section id="portfolio" className="py-32 bg-background border-t border-foreground/5">
            <div className="container mx-auto px-6">
                <div className="mb-20 flex flex-col md:flex-row justify-between items-end gap-8 reveal-hidden">
                    <div>
                        <h2 className="text-[10px] tracking-[0.5em] text-gold uppercase mb-4 font-semibold">Portfolio</h2>
                        <h3 className="text-4xl md:text-5xl font-serif font-light mb-4 italic">Recent Projects</h3>
                        <p className="text-xl font-serif text-muted-foreground font-light italic opacity-80">
                            Enjoy our highlights of recent finished projects here.
                        </p>
                    </div>
                    <a href="#" className="inline-block text-[10px] text-foreground border-b border-foreground/30 pb-2 tracking-[0.4em] hover:text-gold hover:border-gold transition-all uppercase font-semibold">VIEW ALL PROJECTS</a>
                </div>

                <div
                    ref={scrollRef}
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                    className="flex gap-12 overflow-x-auto pb-12 scrollbar-hide snap-x cursor-grab active:cursor-grabbing"
                    style={{ scrollBehavior: 'smooth' }}
                >
                    {projects.map((p, i) => (
                        <div key={i} className="snap-center">
                            <ProjectCard {...p} />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
