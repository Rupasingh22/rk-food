import React from "react";
import { Link } from "react-router-dom";

const junkFoods = [
  {
    id: 1,
    name: "Loaded Nachos",
    price: "₹199",
    image: "/Images/18.jpg",
  },
  {
    id: 2,
    name: "Cheesy Fries",
    price: "₹179",
    image: "/Images/11.jpg",
  },
  {
    id: 3,
    name: "Spicy Popcorn",
    price: "₹149",
    image: "/Images/12.jpg",
  },
  {
    id: 4,
    name: "Chicken Nuggets",
    price: "₹249",
    image: "/Images/13.jpg",
  },
  {
    id: 5,
    name: "Onion Rings",
    price: "₹159",
    image: "/Images/14.jpg",
  },
  {
    id: 6,
    name: "Cheese Balls",
    price: "₹189",
    image: "/Images/15.jpg",
  },
  {
    id: 7,
    name: "Taco Crunch",
    price: "₹299",
    image: "/Images/16.jpg",
  },
  {
    id: 8,
    name: "Loaded Platter",
    price: "₹399",
    image: "/Images/17.jpg",
  },
];

const JunkFood = () => {
  return (
    <div className="bg-black text-white min-h-screen">
      {/* Hero Section */}

      <section className="pt-36 pb-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-orange-500 uppercase tracking-[5px] font-semibold">
                Crunchy & Tasty Collection
              </span>

              <h1 className="text-6xl lg:text-7xl font-bold mt-6 leading-tight">
                Delicious
                <span className="block text-orange-500">Junk Food</span>
              </h1>

              <p className="text-gray-400 mt-8 text-lg leading-8">
                Explore our premium collection of cheesy fries, nachos, nuggets,
                onion rings and more. Perfect snacks for every mood.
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
                  View Cart
                </Link>
              </div>
            </div>

            <div className="relative flex justify-center">
              <div className="absolute w-96 h-96 bg-orange-500/20 blur-[130px] rounded-full"></div>

              <img
                src="/Images/20.jpg"
                alt=""
                className="relative z-10 max-w-[400px] w-full h-auto rounded-xl hover:scale-105 duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features */}

      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-6">
            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 text-center">
              <h3 className="text-4xl font-bold text-orange-500">80+</h3>
              <p className="text-gray-400 mt-2">Snack Varieties</p>
            </div>

            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 text-center">
              <h3 className="text-4xl font-bold text-orange-500">20K+</h3>
              <p className="text-gray-400 mt-2">Happy Customers</p>
            </div>

            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 text-center">
              <h3 className="text-4xl font-bold text-orange-500">4.9★</h3>
              <p className="text-gray-400 mt-2">Top Rated Snacks</p>
            </div>

            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 text-center">
              <h3 className="text-4xl font-bold text-orange-500">30 Min</h3>
              <p className="text-gray-400 mt-2">Fast Delivery</p>
            </div>
          </div>
        </div>
      </section>

      {/* Product Cards */}

      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold">Popular Junk Foods</h2>

            <p className="text-gray-400 mt-4">
              Crispy, cheesy and absolutely irresistible.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {junkFoods.map((item) => (
              <div
                key={item.id}
                className="group bg-white/10 backdrop-blur-lg border border-white/10 rounded-3xl overflow-hidden hover:-translate-y-3 duration-500"
              >
                <div className="overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-72 object-cover group-hover:scale-110 duration-700"
                  />
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-bold">{item.name}</h3>

                  <p className="text-orange-500 text-xl mt-3 font-semibold">
                    {item.price}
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

export default JunkFood;
