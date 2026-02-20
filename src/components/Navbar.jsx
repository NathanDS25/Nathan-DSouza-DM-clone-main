import { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, ChevronDown } from 'lucide-react';

const Navbar = ({ toggleTheme, isDark }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [hidden, setHidden] = useState(false);
    const [lastScrollY, setLastScrollY] = useState(0);
    const [scrollProgress, setScrollProgress] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;
            const height = document.documentElement.scrollHeight - window.innerHeight;
            setScrollProgress((currentScrollY / height) * 100);

            if (currentScrollY > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }

            if (currentScrollY > lastScrollY && currentScrollY > 100 && !isOpen) {
                setHidden(true);
            } else {
                setHidden(false);
            }

            setLastScrollY(currentScrollY);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [lastScrollY, isOpen]);

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${scrolled ? 'bg-charcoal/95 backdrop-blur-xl shadow-[0_4px_30px_rgba(0,0,0,0.1)] py-4' : 'bg-transparent py-8'} ${hidden ? '-translate-y-full' : 'translate-y-0'}`}>

            {/* Scroll Progress Bar (Premium Effect) */}
            <div className="absolute top-0 left-0 h-[2px] bg-gold transition-all duration-100 ease-out" style={{ width: `${scrollProgress}%` }}></div>

            <div className="max-w-[1700px] mx-auto px-12 flex justify-between items-center">
                <a href="/" className="text-warm-white text-xl tracking-[0.8em] font-light font-sans z-50 relative group">
                    DMHOME
                    <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-gold transition-all duration-500 group-hover:w-full"></span>
                </a>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-10">
                    {[
                        { name: 'CATEGORIES' },
                        { name: 'BRANDS' },
                        { name: 'E-CATALOGUE' },
                        { name: 'ABOUT', hasDropdown: true },
                        { name: 'NEWS & EVENTS' },
                        { name: 'SHOP NOW' }
                    ].map((item) => (
                        <a
                            key={item.name}
                            href={`#${item.name.toLowerCase().replace(/ & /g, '-').replace(' ', '-')}`}
                            className="text-[10px] text-warm-white/90 hover:text-gold tracking-[0.25em] transition-all duration-300 font-medium relative group flex items-center gap-1"
                        >
                            {item.name}
                            {item.hasDropdown && <ChevronDown size={10} strokeWidth={2} />}
                            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-gold transition-all duration-300 group-hover:w-full"></span>
                        </a>
                    ))}
                    <button onClick={toggleTheme} className="text-warm-white/70 hover:text-gold transition-all duration-500 hover:rotate-45 ml-4">
                        {isDark ? <Sun size={18} strokeWidth={1.5} /> : <Moon size={18} strokeWidth={1.5} />}
                    </button>
                </div>

                {/* Mobile Menu Button */}
                <div className="md:hidden flex items-center gap-6 z-50 relative">
                    <button onClick={toggleTheme} className="text-warm-white/70 hover:text-gold transition-colors">
                        {isDark ? <Sun size={20} /> : <Moon size={20} />}
                    </button>
                    <button onClick={() => setIsOpen(!isOpen)} className="text-warm-white hover:text-gold transition-colors">
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>

                {/* Mobile Menu Overlay */}
                <div className={`fixed inset-0 bg-charcoal/98 flex flex-col items-center justify-center gap-10 transition-all duration-700 cubic-bezier(0.77, 0, 0.175, 1) ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                    {['CATEGORIES', 'BRANDS', 'E-CATALOGUE', 'ABOUT', 'NEWS & EVENTS', 'SHOP NOW'].map((item, index) => (
                        <a
                            key={item}
                            href={`#${item.toLowerCase().replace(/ & /g, '-').replace(' ', '-')}`}
                            onClick={() => setIsOpen(false)}
                            className={`text-warm-white text-2xl tracking-[0.4em] font-serif italic transition-all duration-700 delay-${index * 100} transform ${isOpen ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}
                        >
                            {item}
                        </a>
                    ))}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
