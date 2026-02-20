import { useRef, useEffect, useState } from 'react';
import { BrandCard } from './BrandCard';

const Brands = () => {
    const scrollRef = useRef(null);
    const [isHovered, setIsHovered] = useState(false);

    const brands = [
        { name: 'agape', description: 'With Agape products the bathroom shifts from functional space to emotional centre of the home, becoming a dynamic and rejuvenating environment devoted to personal wellbeing.' },
        { name: 'Villeroy & Boch', description: 'Timeless elegance, innovative design and extraordinary quality since 1748 for bathroom and wellness, tableware and tiling.' },
        { name: 'TRUSSARDI', description: 'The Trussardi Casa collection is conceived for dynamic and contemporary locations, a sign of the family mood which characterizes the Trussardi maison.' },
        { name: 'Binova', description: 'Binova Offers kitchen collection and finishes of high design and research to satisfy the most demanding customers.' },
        { name: 'Axor', description: 'A brand associated with luxury in bathrooms and kitchens. Avantgarde, one-of-a-kind products and collections are created to the highest aesthetic and technological standards.' },
        { name: 'Roberto Cavalli', description: 'A range of exquisite furniture for your home shares the eclectic spirit of the Roberto Cavalli DNA.' },
        { name: 'Siematic', description: 'Whether purist, classic or urban, good design doesn‘t think of itself, but of the people who use it.' },
    ];

    useEffect(() => {
        const carousel = scrollRef.current;
        if (!carousel || isHovered) return;

        const autoScroll = setInterval(() => {
            if (carousel.scrollLeft >= carousel.scrollWidth - carousel.clientWidth - 1) {
                carousel.scrollTo({ left: 0, behavior: 'smooth' });
            } else {
                carousel.scrollBy({ left: 300, behavior: 'smooth' });
            }
        }, 3000);

        return () => clearInterval(autoScroll);
    }, [isHovered]);

    return (
        <section id="brands" className="py-32 bg-background overflow-hidden relative border-t border-foreground/5">
            <div className="container mx-auto px-6">
                <div className="flex justify-between items-end mb-20">
                    <div>
                        <h2 className="text-sm tracking-[0.5em] text-gold uppercase mb-4 font-sans">Partnerships</h2>
                        <h3 className="text-4xl md:text-5xl font-serif font-light">Our Brands</h3>
                    </div>
                    <a href="#" className="text-[10px] border-b border-foreground pb-2 tracking-[0.4em] hover:text-gold hover:border-gold transition-all uppercase font-sans font-semibold">ALL BRANDS</a>
                </div>

                <div
                    ref={scrollRef}
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                    className="flex gap-12 overflow-x-auto pb-12 scrollbar-hide snap-x cursor-grab active:cursor-grabbing"
                    style={{ scrollBehavior: 'smooth' }}
                >
                    {brands.map((brand, idx) => (
                        <div key={idx} className="snap-center">
                            <BrandCard {...brand} />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Brands;
