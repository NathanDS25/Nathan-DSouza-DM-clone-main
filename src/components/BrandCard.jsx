export const BrandCard = ({ name, description, logo }) => (
    <div className="flex-shrink-0 w-64 md:w-80 group cursor-pointer border border-transparent hover:border-gold/30 p-6 rounded-sm transition-all duration-300 hover:-translate-y-2 bg-card hover:bg-card/80">
        <div className="h-24 flex items-center justify-center mb-6">
            <span className="text-2xl font-sans font-light tracking-wide text-muted-foreground group-hover:text-gold transition-colors">
                {name}
            </span>
        </div>
        <p className="text-xs leading-relaxed text-muted-foreground font-light text-center">
            {description}
        </p>
    </div>
);
