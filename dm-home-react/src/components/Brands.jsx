import { useRef, useEffect } from 'react';
import { BrandCard } from './BrandCard';

const Brands = () => {
    const scrollRef = useRef(null);

    const brands = [
        { name: 'agape', description: 'Products transforming the bathroom into a functional space at the center of the home.' },
        { name: 'Villeroy & Boch', description: 'Timeless elegance, innovative design and extraordinary quality since 1748.' },
        { name: 'TRUSSARDI', description: 'Conceived for dynamic and contemporary locations, a sign of the family mood.' },
        { name: 'Binova', description: 'Kitchen collection and finishes of high design and research.' },
        { name: 'Antoniolupi', description: 'A brand converting bathrooms into one-of-a-kind collections with aesthetic appeal.' },
    ];

    return (
        <section id="brands" className="py-20 bg-background overflow-hidden relative">
            <div className="container mx-auto px-6">
                <div className="flex justify-between items-start mb-16">
                    <h2 className="text-3xl font-sans font-semibold tracking-wide text-foreground">OUR BRANDS</h2>
                    <a href="#" className="text-xs border-b border-foreground pb-2 tracking-[0.2em] hover:opacity-70 transition-opacity">ALL BRANDS</a>
                </div>

                <div
                    ref={scrollRef}
                    className="flex gap-8 overflow-x-auto pb-8 scrollbar-hide snap-x"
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
