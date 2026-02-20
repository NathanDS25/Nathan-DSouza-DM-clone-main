import { useState } from 'react';

const Newsletter = () => {
    const [email, setEmail] = useState('');
    const [status, setStatus] = useState('idle'); // idle, loading, success, error

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!email) return;

        setStatus('loading');

        // Simulate API call
        setTimeout(() => {
            setStatus('success');
            setEmail('');

            // Reset after 3 seconds
            setTimeout(() => setStatus('idle'), 3000);
        }, 1500);
    };

    return (
        <section className="py-24 bg-background border-t border-border">
            <div className="container mx-auto px-6 text-center">
                <h2 className="text-4xl font-serif text-foreground font-light mb-4">Stay Updated</h2>
                <p className="text-muted-foreground mb-12 max-w-lg mx-auto font-light">
                    Subscribe to our newsletter for the latest updates on luxury home furnishings and exclusive offers.
                </p>

                <form onSubmit={handleSubmit} className="max-w-md mx-auto flex gap-4">
                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        disabled={status === 'loading' || status === 'success'}
                        className="flex-1 bg-background border border-border px-4 py-3 text-sm focus:outline-none focus:border-gold transition-colors"
                    />
                    <button
                        type="submit"
                        disabled={status === 'loading' || status === 'success'}
                        className={`px-8 py-3 text-xs tracking-[0.1em] font-medium border transition-all duration-300 ${status === 'success'
                                ? 'bg-green-600 border-green-600 text-white'
                                : 'bg-foreground border-foreground text-background hover:bg-transparent hover:text-foreground'
                            }`}
                    >
                        {status === 'loading' ? 'WAIT...' : status === 'success' ? 'SUBSCRIBED ✓' : 'SUBSCRIBE'}
                    </button>
                </form>
            </div>
        </section>
    );
};

export default Newsletter;
