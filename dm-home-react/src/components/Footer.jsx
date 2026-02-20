import { Facebook, Instagram, Twitter } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';

const Footer = () => {
    const [displayCount, setDisplayCount] = useState(0);
    const sectionRef = useRef(null);

    useEffect(() => {
        const targetCount = parseInt(localStorage.getItem('visit_count') || '0');

        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting && targetCount > 0) {
                let start = 0;
                const duration = 2000;
                const frames = duration / 16;
                const increment = targetCount / frames;

                const timer = setInterval(() => {
                    start += increment;
                    if (start >= targetCount) {
                        setDisplayCount(targetCount);
                        clearInterval(timer);
                    } else {
                        setDisplayCount(Math.ceil(start));
                    }
                }, 16);
                observer.disconnect();
            }
        }, { threshold: 0.1 });

        if (sectionRef.current) observer.observe(sectionRef.current);
        return () => observer.disconnect();
    }, []);

    return (
        <footer ref={sectionRef} className="bg-charcoal text-warm-white py-24">
            <div className="container mx-auto px-8">
                <div className="border-t border-warm-white/10 mb-20"></div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-16">
                    {/* Brand */}
                    <div className="space-y-10">
                        <h2 className="text-2xl font-sans font-light tracking-[0.5em] text-white">DMHOME</h2>
                        <div className="flex gap-6">
                            {[Facebook, Instagram, Twitter].map((Icon, i) => (
                                <a key={i} href="#" className="w-12 h-12 rounded-full border border-warm-white/20 flex items-center justify-center text-warm-white/50 hover:text-gold hover:border-gold transition-all duration-500 group">
                                    <Icon size={18} strokeWidth={1} />
                                </a>
                            ))}
                        </div>

                        <div className="pt-8 border-t border-warm-white/5">
                            <span className="text-[9px] text-warm-white/20 tracking-[0.4em] uppercase block mb-2">Authenticated Visits</span>
                            <div className="text-3xl font-serif text-gold/80 italic">
                                {displayCount.toString().padStart(4, '0')}
                            </div>
                        </div>
                    </div>

                    {[
                        { title: 'NAVIGATION', links: ['Categories', 'Portfolio', 'About', 'News & Events', 'Contact Us'] },
                        { title: 'CONTACT', links: ['T: +66 2 365 0789', 'F: +66 2 365 0781', 'E: WELCOME@DM-HOME.COM'] },
                    ].map((col, idx) => (
                        <div key={idx}>
                            <h3 className="text-xs font-semibold tracking-[0.2em] mb-10 text-white/90">{col.title}</h3>
                            <ul className="space-y-5">
                                {col.links.map(link => (
                                    <li key={link}>
                                        <a href="#" className="text-[11px] text-warm-white/40 hover:text-gold tracking-[0.15em] transition-all duration-300 uppercase block">
                                            {link}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}

                    <div>
                        <h3 className="text-xs font-semibold tracking-[0.2em] mb-10 text-white/90">ADDRESS</h3>
                        <p className="text-[11px] text-warm-white/40 leading-[2.2] tracking-widest uppercase font-sans">
                            555 THONG LO 19,<br />
                            SUKHUMVIT 55,<br />
                            KLONGTON-NUA, WATTANA,<br />
                            BANGKOK 10110, THAILAND
                        </p>
                    </div>
                </div>

                <div className="mt-24 pt-12 border-t border-warm-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-[9px] text-warm-white/20 tracking-widest uppercase">© 2024 DM HOME. All Rights Reserved.</p>
                    <div className="flex gap-8 text-[9px] text-warm-white/20 tracking-widest uppercase">
                        <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-gold transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
