import React from "react";
import { Link } from "react-router-dom";

const nonVegItems = [
  {
    id: 1,
    name: "Chicken Biryani",
    price: "₹299",
    image: "/Images/n2.jpg",
  },
  {
    id: 2,
    name: "Butter Chicken",
    price: "₹349",
    image: "/Images/n3.jpg",
  },
  {
    id: 3,
    name: "Chicken Tandoori",
    price: "₹399",
    image: "/Images/n4.jpg",
  },
  {
    id: 4,
    name: "Mutton Curry",
    price: "₹449",
    image: "/Images/n5.jpg",
  },
  {
    id: 5,
    name: "Chicken Kebab",
    price: "₹279",
    image: "/Images/n6.jpg",
  },
  {
    id: 6,
    name: "Fish Fry",
    price: "₹329",
    image: "/Images/n7.jpg",
  },
  {
    id: 7,
    name: "Prawn Masala",
    price: "₹499",
    image: "/Images/n8.jpg",
  },
  {
    id: 8,
    name: "Chicken Wings",
    price: "₹259",
    image: "/Images/n9.jpg",
  },
];

const NonVeg = () => {
  return (
    <div className="bg-black text-white min-h-screen">
      {/* Hero Section */}

      <section className="pt-36 pb-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-orange-500 uppercase tracking-[5px] font-semibold">
                Premium Non-Veg Collection
              </span>

              <h1 className="text-6xl lg:text-7xl font-bold mt-6 leading-tight">
                Rich & Juicy
                <span className="block text-orange-500">Non-Veg Dishes</span>
              </h1>

              <p className="text-gray-400 mt-8 text-lg leading-8">
                Experience authentic flavors with our premium selection of
                chicken, mutton, fish and seafood dishes prepared by expert
                chefs.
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
                src="/Images/n1.jpg"
                alt="Non Veg"
                className="relative z-10 rounded-xl w-[550px] hover:scale-105 duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}

      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-6">
            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 text-center">
              <h3 className="text-4xl font-bold text-orange-500">120+</h3>
              <p className="text-gray-400 mt-2">Non-Veg Dishes</p>
            </div>

            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 text-center">
              <h3 className="text-4xl font-bold text-orange-500">30K+</h3>
              <p className="text-gray-400 mt-2">Orders Delivered</p>
            </div>

            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 text-center">
              <h3 className="text-4xl font-bold text-orange-500">4.9★</h3>
              <p className="text-gray-400 mt-2">Customer Rating</p>
            </div>

            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 text-center">
              <h3 className="text-4xl font-bold text-orange-500">30 Min</h3>
              <p className="text-gray-400 mt-2">Fast Delivery</p>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}

      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold">Best Selling Non-Veg Dishes</h2>

            <p className="text-gray-400 mt-4">
              Freshly cooked, richly flavored and delivered hot.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {nonVegItems.map((item) => (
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

export default NonVeg;
