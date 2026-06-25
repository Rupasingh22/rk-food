import React from "react";
import { Link } from "react-router-dom";

const fastFoods = [
  {
    id: 1,
    name: "Cheese Burger",
    price: "₹199",
    image: "/Images/1.jpg",
  },
  {
    id: 2,
    name: "Loaded Pizza",
    price: "₹299",
    image: "/Images/2.jpg",
  },
  {
    id: 3,
    name: "French Fries",
    price: "₹149",
    image: "/Images/3.jpg",
  },
  {
    id: 4,
    name: "Chicken Wrap",
    price: "₹249",
    image: "/Images/4.jpg",
  },
  {
    id: 5,
    name: "Sandwich",
    price: "₹179",
    image: "/Images/5.jpg",
  },
  {
    id: 6,
    name: "Hot Dog",
    price: "₹229",
    image: "/Images/6.jpg",
  },
  {
    id: 7,
    name: "Chicken Nuggets",
    price: "₹259",
    image: "/Images/7.jpg",
  },
  {
    id: 8,
    name: "Loaded Burger",
    price: "₹349",
    image: "/Images/8.jpg",
  },
];

const FastFood = () => {
  return (
    <div className="bg-black text-white min-h-screen">
      {/* Hero Section */}

      <section className="pt-36 pb-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-orange-500 uppercase tracking-[5px] font-semibold">
                Most Popular Collection
              </span>

              <h1 className="text-6xl lg:text-7xl font-bold mt-6 leading-tight">
                Tasty
                <span className="block text-orange-500">Fast Food</span>
              </h1>

              <p className="text-gray-400 mt-8 text-lg leading-8">
                Freshly prepared burgers, pizzas, fries and wraps made with
                premium ingredients and delivered hot to your door.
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
                src="/Images/1.jpg"
                alt=""
                className="relative z-10 max-w-[300px] w-full h-auto rounded-xl hover:scale-105 duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Highlight Cards */}

      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-6">
            <div className="bg-white/10 p-6 rounded-3xl text-center">
              <h3 className="text-4xl font-bold text-orange-500">100+</h3>
              <p className="text-gray-400 mt-2">Fast Food Items</p>
            </div>

            <div className="bg-white/10 p-6 rounded-3xl text-center">
              <h3 className="text-4xl font-bold text-orange-500">25K+</h3>
              <p className="text-gray-400 mt-2">Orders Delivered</p>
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
            <h2 className="text-5xl font-bold">Trending Fast Foods</h2>

            <p className="text-gray-400 mt-4">
              Choose your favorite meal and enjoy instant delivery.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {fastFoods.map((item) => (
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

export default FastFood;
