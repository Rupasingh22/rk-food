import React from "react";
import { Link } from "react-router-dom";

const chocolates = [
  {
    id: 1,
    name: "Dark Chocolate",
    price: "₹199",
    image: "/Images/d1.jpg",
  },
  {
    id: 2,
    name: "Milk Chocolate",
    price: "₹249",
    image: "/Images/d2.jpg",
  },
  {
    id: 3,
    name: "Chocolate Truffle",
    price: "₹299",
    image: "/Images/d4.jpg",
  },
  {
    id: 4,
    name: "Chocolate Cake",
    price: "₹399",
    image: "/Images/d5.jpg",
  },
  {
    id: 5,
    name: "Chocolate Coffee",
    price: "₹399",
    image: "/Images/d6.jpg",
  },
  {
    id: 6,
    name: "Chocolate powder",
    price: "₹249",
    image: "/Images/d7.jpg",
  },
  {
    id: 7,
    name: "Chocolate Corn",
    price: "₹499",
    image: "/Images/d8.jpg",
  },
  {
    id: 8,
    name: "Chocolate Toffee",
    price: "₹500",
    image: "/Images/d9.jpg",
  },
  {
    id: 9,
    name: "Chocolate sake",
    price: "₹350",
    image: "/Images/d10.jpg",
  },
];

const Chocolate = () => {
  return (
    <div className="bg-black text-white min-h-screen">
      {/* Hero Section */}
      <section className="pt-36 pb-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-orange-500 uppercase tracking-[5px] font-semibold">
                Premium Collection
              </span>

              <h1 className="text-6xl lg:text-7xl font-bold mt-6 leading-tight">
                Delicious
                <span className="block text-orange-500">Chocolates</span>
              </h1>

              <p className="text-gray-400 mt-8 text-lg leading-8">
                Discover handcrafted chocolates made with the finest cocoa, rich
                flavors and premium ingredients.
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
              <div className="absolute w-80 h-80 bg-orange-500/20 blur-[120px] rounded-full"></div>

              <img
                src="/Images/d3.jpg"
                alt=""
                className="relative rounded-xl z-10 w-[500px] hover:scale-105 duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Product Section */}

      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold">Featured Chocolates</h2>

            <p className="text-gray-400 mt-4">
              Taste the luxury of premium chocolates.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {chocolates.map((item) => (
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

export default Chocolate;
