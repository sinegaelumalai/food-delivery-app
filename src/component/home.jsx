import Hero from "../component/Hero";
import RestaurantCard from "../component/RestaurantCard";

const Home = () => {
    const restaurants = [
        {
            name: "Pizza Hub",
            cuisine: "Italian",
            rating: "4.5",
            image:
                "https://images.unsplash.com/photo-1513104890138-7c749659a591",
        },
        {
            name: "Burger King",
            cuisine: "Fast Food",
            rating: "4.2",
            image:
                "https://images.unsplash.com/photo-1568901346375-23c9450c58cd",
        },
        {
            name: "Spicy Bowl",
            cuisine: "Indian",
            rating: "4.7",
            image:
                "https://images.unsplash.com/photo-1585937421612-70a008356fbe",
        },
    ];

    return (
        <>
            <Hero />

            <section className="py-14 px-6 bg-gray-100">
                <h2 className="text-3xl font-bold text-center mb-10">
                    Featured Restaurants
                </h2>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {restaurants.map((item, index) => (
                        <RestaurantCard key={index} {...item} />
                    ))}
                </div>
            </section>
        </>
    );
};

export default Home;