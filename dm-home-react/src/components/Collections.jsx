import { useRef, useEffect, useState } from 'react';

const CollectionCard = ({ image, title, subtitle, link = "#" }) => {
    const cardRef = useRef(null);
    const imgRef = useRef(null);

    const handleMouseMove = (e) => {
        if (!cardRef.current || !imgRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const moveX = (x - centerX) * 0.02;
        const moveY = (y - centerY) * 0.02;

        cardRef.current.style.setProperty('--mouse-x', `${moveX}px`);
        cardRef.current.style.setProperty('--mouse-y', `${moveY}px`);
    };

    useEffect(() => {
        const handleScroll = () => {
            if (!cardRef.current || !imgRef.current) return;

            const rect = cardRef.current.getBoundingClientRect();
            const windowHeight = window.innerHeight;

            const cardCenter = rect.top + rect.height / 2;
            const viewportCenter = windowHeight / 2;
            const distanceFromCenter = cardCenter - viewportCenter;

            const scrollMove = distanceFromCenter * 0.15;

            imgRef.current.style.transform = `scale(1.3) translateY(${scrollMove}px)`;
        };

        window.addEventListener('scroll', handleScroll);
        handleScroll();

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <a
            href={link}
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={() => {
                if (cardRef.current) {
                    cardRef.current.style.setProperty('--mouse-x', '0px');
                    cardRef.current.style.setProperty('--mouse-y', '0px');
                }
            }}
            className="group relative overflow-hidden aspect-[16/9] md:aspect-[21/9] block rounded-sm shadow-2xl"
        >
            <div className="absolute inset-0 scale-[1.2]">
                <img
                    ref={imgRef}
                    src={image}
                    alt={title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-100 ease-out will-change-transform"
                />
            </div>
            <div className="absolute inset-0 bg-charcoal/40 group-hover:bg-charcoal/30 transition-all duration-700"></div>

            <div className="absolute inset-0 flex flex-col items-center justify-center text-warm-white p-8">
                <p className="text-[10px] tracking-[0.6em] uppercase mb-6 opacity-0 group-hover:opacity-100 transition-all duration-1000 transform translate-y-6 group-hover:translate-y-0">
                    Explore
                </p>
                <div className="overflow-hidden mb-4">
                    <h3 className="text-5xl md:text-8xl font-serif italic transform transition-transform duration-1000 group-hover:scale-110">
                        {title}
                    </h3>
                </div>
                <div className="w-24 h-[1px] bg-gold scale-x-0 group-hover:scale-x-100 transition-transform duration-1000 origin-center"></div>
                <p className="mt-8 text-[10px] md:text-xs tracking-[0.3em] font-light max-w-lg text-center opacity-0 group-hover:opacity-100 transition-all duration-1000 delay-200 uppercase leading-relaxed">
                    {subtitle}
                </p>
            </div>

            {/* Border Frame Overlay */}
            <div className="absolute inset-4 border border-warm-white/10 pointer-events-none group-hover:inset-8 group-hover:border-warm-white/30 transition-all duration-1000"></div>
        </a>
    );
};

const Collections = () => {
    return (
        <section id="collections" className="py-32 bg-background relative z-10">
            <div className="container mx-auto px-6 flex flex-col gap-20">
                <div className="flex flex-col md:flex-row justify-between items-start border-b border-foreground/5 pb-16 gap-10">
                    <div className="reveal-hidden">
                        <h2 className="text-[10px] tracking-[0.6em] text-gold uppercase mb-6 font-semibold">The Discovery</h2>
                        <h3 className="text-5xl md:text-7xl font-serif font-light leading-tight italic">Product Collections</h3>
                    </div>
                    <div className="max-w-xl reveal-hidden">
                        <p className="text-lg text-muted-foreground font-light leading-relaxed italic border-l-2 border-gold/30 pl-8 py-2">
                            "Hundreds of choices filtered down for the best of the best. For the purest of dream and function—and for an intensity of comfort and beauty."
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-20">
                    <div className="reveal-hidden">
                        <CollectionCard
                            image="/collection-luxe.jpg"
                            title="LUXE"
                            subtitle="Wondrous collections of spectacular hand-made and one-off products acquired from the world’s best designer brands."
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
                        <div className="reveal-hidden">
                            <CollectionCard
                                image="/collection-modern.jpg"
                                title="Purified"
                                subtitle="Focus on simplicity and organic forms for a modern living space."
                            />
                        </div>
                        <div className="reveal-hidden h-full">
                            <div className="bg-charcoal h-full p-16 flex flex-col justify-center items-center text-center text-warm-white border border-gold/10 relative group overflow-hidden min-h-[400px]">
                                <div className="absolute inset-0 bg-gold/5 opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
                                <h3 className="text-4xl md:text-5xl font-serif italic mb-8">Advice & Selection</h3>
                                <div className="w-12 h-[1px] bg-gold/50 mb-8 transition-all duration-1000 group-hover:w-32"></div>
                                <p className="text-[10px] tracking-[0.4em] font-light mb-12 opacity-60 leading-loose max-w-xs uppercase">
                                    Bespoke selections of furnishing pieces tailored to your unique vision.
                                </p>
                                <a href="#" className="group relative text-[10px] tracking-[0.5em] text-gold uppercase font-bold py-2">
                                    <span className="relative z-10">Learn More</span>
                                    <span className="absolute bottom-0 left-0 w-full h-[1px] bg-gold transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></span>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Collections;
