const Hero = () => {
    return (
        <section className="bg-orange-50 min-h-[80vh] flex items-center justify-center px-6">
            <div className="text-center max-w-3xl">
                <h1 className="text-5xl font-bold text-gray-800 leading-tight">
                    Delicious Food, Delivered Fast 🍕
                </h1>

                <p className="mt-4 text-lg text-gray-600">
                    Order your favorite meals from top restaurants near you.
                </p>

                <div className="mt-8 flex justify-center gap-4">
                    <button className="bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition">
                        Order Now
                    </button>

                    <button className="border border-orange-500 text-orange-500 px-6 py-3 rounded-lg hover:bg-orange-100 transition">
                        Explore Menu
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Hero;