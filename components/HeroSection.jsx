

export default function HeroSection() {
    return (
        <div className="relative w-full h-56">
            <img
                src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
                alt="hero"
                className="w-full h-full object-cover"
            />
            <div className="absolute bottom-0 left-0 w-full bg-black/60 p-4 text-white">
                <h2 className="text-2xl font-bold">January 2022</h2>
            </div>
        </div>
    );
}