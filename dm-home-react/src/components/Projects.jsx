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
    const projects = [
        { title: '749 RESIDENCE', image: '/project-1.jpg', desc: 'Standing as the ultra-high net worth individuals residence of choice.' },
        { title: 'LAVIQ', image: '/project-2.jpg', desc: 'From the first step into the property to the least expected second of an hour.' },
        { title: 'SHAA ASOKE', image: '/project-3.jpg', desc: 'Every eye contact means a thousand words. Every element whispers sophisticated deliberation.' },
        { title: 'TELA THONGLOR', image: '/project-4.jpg', desc: 'Amidst bustling Thonglor comes the ultra-luxury residence meticulously designed.' },

    ];

    return (
        <section id="portfolio" className="py-32 bg-background">
            <div className="container mx-auto px-6">
                <div className="mb-16 reveal-hidden" id="projects-header">
                    <h2 className="text-4xl font-medium tracking-tight text-foreground font-sans mb-4">RECENT PROJECTS</h2>
                    <p className="text-2xl font-serif text-muted-foreground font-light italic">
                        Enjoy our highlights of recent finished projects here.
                    </p>
                </div>

                <div className="flex gap-12 overflow-x-auto pb-12 scrollbar-hide snap-x">
                    {projects.map((p, i) => (
                        <div key={i} className="snap-center">
                            <ProjectCard {...p} />
                        </div>
                    ))}
                </div>

                <div className="mt-12">
                    <a href="#" className="inline-block text-xs text-foreground border-b border-foreground pb-2 tracking-[0.2em] hover:text-gold hover:border-gold transition-all uppercase">VIEW ALL PROJECTS</a>
                </div>
            </div>
        </section>
    );
};

export default Projects;
