import React from "react";
import { Link } from "react-router-dom";

const drinks = [
  {
    id: 1,
    name: "Fresh Orange Juice",
    price: "₹149",
    image: "/Images/c2.jpg",
  },
  {
    id: 2,
    name: "Cold Coffee",
    price: "₹199",
    image: "/Images/c3.jpg",
  },
  {
    id: 3,
    name: "Mango Shake",
    price: "₹179",
    image: "/Images/c4.jpg",
  },
  {
    id: 4,
    name: "Chocolate Smoothie",
    price: "₹249",
    image: "/Images/c5.jpg",
  },
  {
    id: 5,
    name: "Strawberry Mocktail",
    price: "₹229",
    image: "/Images/c6.jpg",
  },
  {
    id: 6,
    name: "Blue Lagoon",
    price: "₹269",
    image: "/Images/c7.jpg",
  },
  {
    id: 7,
    name: "Lemon Mojito",
    price: "₹189",
    image: "/Images/c8.jpg",
  },
  {
    id: 8,
    name: "Energy Drink",
    price: "₹159",
    image: "/Images/c9.jpg",
  },
];

const Drink = () => {
  return (
    <div className="bg-black text-white min-h-screen">
      {/* Hero Section */}

      <section className="pt-36 pb-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-orange-500 uppercase tracking-[5px] font-semibold">
                Premium Beverage Collection
              </span>

              <h1 className="text-6xl lg:text-7xl font-bold mt-6 leading-tight">
                Refreshing
                <span className="block text-orange-500">Drinks</span>
              </h1>

              <p className="text-gray-400 mt-8 text-lg leading-8">
                Discover refreshing juices, shakes, smoothies and mocktails
                crafted with premium ingredients for an unforgettable taste.
              </p>

              <div className="flex gap-5 mt-10">
                <Link
                  to="/order"
                  className="bg-orange-500 px-8 py-4 rounded-full hover:bg-orange-600 duration-300"
                >
                  Order Now
                </Link>

                <Link
                  to="/cart"
                  className="border border-white px-8 py-4 rounded-full hover:bg-white hover:text-black duration-300"
                >
                  Add To Cart
                </Link>
              </div>
            </div>

            <div className="relative flex justify-center">
              <div className="absolute w-96 h-96 bg-orange-500/20 blur-[130px] rounded-full"></div>

              <img
                src="/Images/c1.jpg"
                alt=""
                className="relative rounded-xl z-10 w-[500px] hover:scale-105 duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}

      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-6">
            <div className="bg-white/10 p-6 rounded-3xl text-center">
              <h3 className="text-4xl font-bold text-orange-500">50+</h3>
              <p className="text-gray-400 mt-2">Premium Drinks</p>
            </div>

            <div className="bg-white/10 p-6 rounded-3xl text-center">
              <h3 className="text-4xl font-bold text-orange-500">15K+</h3>
              <p className="text-gray-400 mt-2">Orders Monthly</p>
            </div>

            <div className="bg-white/10 p-6 rounded-3xl text-center">
              <h3 className="text-4xl font-bold text-orange-500">4.9★</h3>
              <p className="text-gray-400 mt-2">Customer Rating</p>
            </div>

            <div className="bg-white/10 p-6 rounded-3xl text-center">
              <h3 className="text-4xl font-bold text-orange-500">30 Min</h3>
              <p className="text-gray-400 mt-2">Fast Delivery</p>
            </div>
          </div>
        </div>
      </section>

      {/* Products */}

      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold">Our Best Drinks</h2>

            <p className="text-gray-400 mt-4">
              Freshly prepared and delivered chilled.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {drinks.map((drink) => (
              <div
                key={drink.id}
                className="group bg-white/10 backdrop-blur-lg border border-white/10 rounded-3xl overflow-hidden hover:-translate-y-3 duration-500"
              >
                <div className="overflow-hidden">
                  <img
                    src={drink.image}
                    alt={drink.name}
                    className="w-full h-72 object-cover group-hover:scale-110 duration-700"
                  />
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-bold">{drink.name}</h3>

                  <p className="text-orange-500 text-xl mt-3 font-semibold">
                    {drink.price}
                  </p>

                  <button className="w-full mt-5 bg-orange-500 hover:bg-orange-600 py-3 rounded-xl duration-300">
                    Add To Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Drink;
