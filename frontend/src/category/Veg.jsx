import React from "react";
import { Link } from "react-router-dom";

const vegItems = [
  {
    id: 1,
    name: "Paneer Butter Masala",
    price: "₹249",
    image: "/Images/v2.jpg",
  },
  {
    id: 2,
    name: "Veg Biryani",
    price: "₹219",
    image: "/Images/v3.jpg",
  },
  {
    id: 3,
    name: "Mix Veg Curry",
    price: "₹199",
    image: "/Images/v4.jpg",
  },
  {
    id: 4,
    name: "Palak Paneer",
    price: "₹269",
    image: "/Images/v5.jpg",
  },
  {
    id: 5,
    name: "Veg Manchurian",
    price: "₹229",
    image: "/Images/v6.jpg",
  },
  {
    id: 6,
    name: "Stuffed Naan",
    price: "₹149",
    image: "/Images/v7.jpg",
  },
  {
    id: 7,
    name: "Vegetable Salad",
    price: "₹179",
    image: "/Images/v8.jpg",
  },
  {
    id: 8,
    name: "Healthy Bowl",
    price: "₹299",
    image: "/Images/v9.jpg",
  },
];

const Veg = () => {
  return (
    <div className="bg-black text-white min-h-screen">
      {/* Hero Section */}

      <section className="pt-36 pb-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-orange-500 uppercase tracking-[5px] font-semibold">
                Fresh & Healthy Collection
              </span>

              <h1 className="text-6xl lg:text-7xl font-bold mt-6 leading-tight">
                Pure
                <span className="block text-orange-500">Vegetarian Food</span>
              </h1>

              <p className="text-gray-400 mt-8 text-lg leading-8">
                Experience farm-fresh vegetables, premium ingredients and
                healthy recipes prepared by our expert chefs for a delicious and
                nutritious meal.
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
              <div className="absolute w-96 h-96 bg-orange-500/20 blur-[140px] rounded-full"></div>

              <img
                src="/Images/v1.jpg"
                alt="Veg Food"
                className="relative rounded-xl z-10 w-[550px] hover:scale-105 duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Premium Features */}

      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-6">
            <div className="bg-white/10 backdrop-blur-lg p-6 rounded-3xl text-center">
              <h3 className="text-4xl font-bold text-orange-500">100%</h3>
              <p className="text-gray-400 mt-2">Fresh Ingredients</p>
            </div>

            <div className="bg-white/10 backdrop-blur-lg p-6 rounded-3xl text-center">
              <h3 className="text-4xl font-bold text-orange-500">80+</h3>
              <p className="text-gray-400 mt-2">Veg Dishes</p>
            </div>

            <div className="bg-white/10 backdrop-blur-lg p-6 rounded-3xl text-center">
              <h3 className="text-4xl font-bold text-orange-500">4.9★</h3>
              <p className="text-gray-400 mt-2">Customer Rating</p>
            </div>

            <div className="bg-white/10 backdrop-blur-lg p-6 rounded-3xl text-center">
              <h3 className="text-4xl font-bold text-orange-500">30 Min</h3>
              <p className="text-gray-400 mt-2">Quick Delivery</p>
            </div>
          </div>
        </div>
      </section>

      {/* Products */}

      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold">Healthy & Tasty Dishes</h2>

            <p className="text-gray-400 mt-4">
              Nutritious meals crafted with premium vegetables and authentic
              flavors.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {vegItems.map((item) => (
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

      {/* Why Choose Veg */}

      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-white/10 backdrop-blur-xl rounded-[40px] p-10 lg:p-16">
            <div className="grid lg:grid-cols-3 gap-8 text-center">
              <div>
                <h3 className="text-3xl font-bold text-orange-500 mb-4">
                  Organic Quality
                </h3>
                <p className="text-gray-400">
                  Fresh vegetables sourced from trusted farms.
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-orange-500 mb-4">
                  Healthy Recipes
                </h3>
                <p className="text-gray-400">
                  Balanced nutrition with amazing taste.
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-orange-500 mb-4">
                  Fast Delivery
                </h3>
                <p className="text-gray-400">
                  Hot and fresh meals delivered at your doorstep.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Veg;
