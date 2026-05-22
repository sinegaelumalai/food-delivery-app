import { useState } from "react";
import RestaurantCard from "./restaurantCard";


const Restaurants = () => {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const restaurants = [
    {
      name: "Pizza Hub",
      cuisine: "Italian",
      rating: "4.5",
      image: "https://images.unsplash.com/photo-1513104890138-7c749659a591",
    },
  ];

  const filteredRestaurants = restaurants.filter((item) => {
    const matchSearch = item.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchFilter =
      filter === "All" || item.cuisine === filter;

    return matchSearch && matchFilter;
  });

  return (
    <section>
      <SearchBar search={search} setSearch={setSearch} />
      <FilterBar filter={filter} setFilter={setFilter} />

      {filteredRestaurants.map((item, index) => (
        <RestaurantCard key={index} {...item} />
      ))}
    </section>
  );
};

export default Restaurants;