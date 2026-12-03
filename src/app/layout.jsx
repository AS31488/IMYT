import './globals.css';

export const metadata = {
    title: 'IMYT — 100,000+ Movie Trailers from the Silent Era to 2026+',
    description:
        'Stream movie trailers, teasers, and explore full cast and crew credits from the silent picture era through 2026+ powered by TMDB.',
    referrer: 'strict-origin-when-cross-origin',
};

export default function RootLayout({ children }) {
    return (
        <html lang="en" className="dark">
            <body className="bg-zinc-950 text-zinc-100 antialiased selection:bg-amber-500 selection:text-zinc-950">
                {children}
            </body>
        </html>
    );
}