import React from "react";
import { useState } from "react";
import { Link } from "react-router-dom";

const Home = () => {
  const [activeCategory, setActiveCategory] = useState("veg");

  const foodData = {
    veg: [
      { name: "Paneer Tikka", price: 199, image: "/Images/v10.jpg" },
      { name: "Veg Biryani", price: 249, image: "/Images/v2.jpg" },
      { name: "Dal Makhani", price: 179, image: "/Images/v3.jpg" },
      { name: "Mix Veg", price: 169, image: "/Images/v4.jpg" },
      { name: "Veg Kofta", price: 229, image: "/Images/v5.jpg" },
      { name: "Palak Paneer", price: 199, image: "/Images/v6.jpg" },
      { name: "Mushroom Curry", price: 189, image: "/Images/v7.jpg" },
      { name: "Chole Bhature", price: 149, image: "/Images/v8.jpg" },
      { name: "Veg Noodles", price: 159, image: "/Images/v9.jpg" },
      { name: "Veg Manchurian", price: 179, image: "/Images/v10.jpg" },
    ],

    nonveg: [
      { name: "Chicken Biryani", price: 299, image: "/Images/n1.jpg" },
      { name: "Butter Chicken", price: 349, image: "/Images/2.jpg" },
      { name: "Chicken Curry", price: 269, image: "/Images/n3.jpg" },
      { name: "Mutton Curry", price: 399, image: "/Images/n4.jpg" },
      { name: "Chicken Tikka", price: 279, image: "/Images/n5.jpg" },
      { name: "Fish Fry", price: 249, image: "/Images/n6.jpg" },
      { name: "Chicken Roll", price: 199, image: "/Images/n7.jpg" },
      { name: "Egg Curry", price: 179, image: "/Images/n8.jpg" },
      { name: "Chicken Momos", price: 149, image: "/Images/n9.jpg" },
      { name: "Chicken Wings", price: 229, image: "/Images/n10.jpg" },
    ],

    fastfood: [
      { name: "Chicken Biryani", price: 299, image: "/Images/n1.jpg" },
      { name: "Butter Chicken", price: 349, image: "/Images/2.jpg" },
      { name: "Chicken Curry", price: 269, image: "/Images/n3.jpg" },
      { name: "Mutton Curry", price: 399, image: "/Images/n4.jpg" },
      { name: "Chicken Tikka", price: 279, image: "/Images/n5.jpg" },
      { name: "Fish Fry", price: 249, image: "/Images/n6.jpg" },
      { name: "Chicken Roll", price: 199, image: "/Images/n7.jpg" },
      { name: "Egg Curry", price: 179, image: "/Images/n8.jpg" },
      { name: "Chicken Momos", price: 149, image: "/Images/n9.jpg" },
      { name: "Chicken Wings", price: 229, image: "/Images/n10.jpg" },
    ],

    drink: [
      { name: "Chicken Biryani", price: 299, image: "/Images/c1.jpg" },
      { name: "Butter Chicken", price: 349, image: "/Images/c2.jpg" },
      { name: "Chicken Curry", price: 269, image: "/Images/c3.jpg" },
      { name: "Mutton Curry", price: 399, image: "/Images/c4.jpg" },
      { name: "Chicken Tikka", price: 279, image: "/Images/c5.jpg" },
      { name: "Fish Fry", price: 249, image: "/Images/c6.jpg" },
      { name: "Chicken Roll", price: 199, image: "/Images/c7.jpg" },
      { name: "Egg Curry", price: 179, image: "/Images/c8.jpg" },
      { name: "Chicken Momos", price: 149, image: "/Images/c9.jpg" },
      { name: "Chicken Wings", price: 229, image: "/Images/c10.jpg" },
    ],

    chocolate: [
      { name: "Chicken Biryani", price: 299, image: "/Images/d1.jpg" },
      { name: "Butter Chicken", price: 349, image: "/Images/d2.jpg" },
      { name: "Chicken Curry", price: 269, image: "/Images/d3.jpg" },
      { name: "Mutton Curry", price: 399, image: "/Images/d4.jpg" },
      { name: "Chicken Tikka", price: 279, image: "/Images/d5.jpg" },
      { name: "Fish Fry", price: 249, image: "/Images/d6.jpg" },
      { name: "Chicken Roll", price: 199, image: "/Images/d7.jpg" },
      { name: "Egg Curry", price: 179, image: "/Images/d8.jpg" },
      { name: "Chicken Momos", price: 149, image: "/Images/d9.jpg" },
      { name: "Chicken Wings", price: 229, image: "/Images/d10.jpg" },
    ],

    fastfood: [
      { name: "Chicken Biryani", price: 299, image: "/Images/n1.jpg" },
      { name: "Butter Chicken", price: 349, image: "/Images/2.jpg" },
      { name: "Chicken Curry", price: 269, image: "/Images/n3.jpg" },
      { name: "Mutton Curry", price: 399, image: "/Images/n4.jpg" },
      { name: "Chicken Tikka", price: 279, image: "/Images/n5.jpg" },
      { name: "Fish Fry", price: 249, image: "/Images/n6.jpg" },
      { name: "Chicken Roll", price: 199, image: "/Images/n7.jpg" },
      { name: "Egg Curry", price: 179, image: "/Images/n8.jpg" },
      { name: "Chicken Momos", price: 149, image: "/Images/n9.jpg" },
      { name: "Chicken Wings", price: 229, image: "/Images/n10.jpg" },
    ],
  };
  return (
    <>
      <section className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-red-50 pt-28 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div>
              <span className="bg-orange-100 text-orange-600 px-4 py-2 rounded-full font-semibold">
                🍔 India's Favourite Food Hub
              </span>

              <h1 className="text-5xl md:text-7xl font-extrabold mt-6 leading-tight">
                Taste The
                <span className="text-orange-500"> Best Food </span>
                Anytime
              </h1>

              <p className="text-gray-600 text-lg mt-6 max-w-xl">
                Fresh ingredients, delicious recipes, and lightning-fast
                delivery. Explore hundreds of mouth-watering dishes from burgers
                to biryani.
              </p>

              <div className="flex flex-wrap gap-4 mt-8">
                <Link to="/order">
                  <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-full font-semibold shadow-lg transition">
                    Order Now
                  </button>
                </Link>
                <Link to="/addtocart">
                <button className="border-2 border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white px-8 py-4 rounded-full font-semibold transition">
                  Cart
                </button>
                </Link>
              </div>

              {/* Stats */}
              <div className="flex gap-8 mt-10">
                <div>
                  <h3 className="text-3xl font-bold">500+</h3>
                  <p className="text-gray-500">Food Items</p>
                </div>

                <div>
                  <h3 className="text-3xl font-bold">50K+</h3>
                  <p className="text-gray-500">Customers</p>
                </div>

                <div>
                  <h3 className="text-3xl font-bold">4.9★</h3>
                  <p className="text-gray-500">Rating</p>
                </div>
              </div>
            </div>

            {/* Right Images */}
            <div className="relative flex justify-center items-center">
              <div className="absolute w-80 h-80 bg-orange-300 rounded-full blur-3xl opacity-30"></div>

              <img
                src="/Images/1.jpg"
                alt=""
                className="w-54 rounded-xl absolute top-0 left-0 hover:scale-110 transition duration-500"
              />

              <img
                src="/Images/2.jpg"
                alt=""
                className="w-60 rounded-xl hover:scale-110 transition duration-500 z-10"
              />

              <img
                src="/Images/n3.jpg"
                alt=""
                className="w-44 rounded-xl absolute bottom-0 left-10 hover:scale-110 transition duration-500"
              />

              <img
                src="/Images/c4.jpg"
                alt=""
                className="w-44 rounded-xl absolute top-10 right-0 hover:scale-110 transition duration-500"
              />

              <img
                src="/Images/v5.jpg"
                alt=""
                className="w-36 rounded-xl absolute bottom-0 right-5 hover:scale-110 transition duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Product Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-orange-500 font-semibold tracking-widest uppercase">
              Our Menu
            </span>

            <h2 className="text-4xl md:text-5xl font-bold mt-4">
              Popular Food Items
            </h2>

            <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
              Discover our most loved dishes made with fresh ingredients and
              authentic flavors.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {/* Card 1 */}

            <div className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-500">
              <div className="overflow-hidden">
                <img
                  src="/Images/1.jpg"
                  alt=""
                  className="w-full h-60 object-cover group-hover:scale-110 transition duration-500"
                />
              </div>

              <div className="p-6">
                <div className="flex justify-between items-center">
                  <span className="bg-orange-100 text-orange-500 px-3 py-1 rounded-full text-sm">
                    Fast Food
                  </span>

                  <span className="font-bold text-xl text-orange-500">
                    ₹199
                  </span>
                </div>

                <h3 className="text-2xl font-bold mt-4">Cheese Burger</h3>
                <p className="text-gray-500 mt-2">
                  Juicy grilled burger with cheese and veggies.
                </p>

                <Link to="/order">
                  <button className="w-full mt-5 bg-orange-500 text-white py-3 rounded-xl hover:bg-orange-600">
                    Order Now
                  </button>
                </Link>
              </div>
            </div>

            {/* Card 2 */}

            <div className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-500">
              <div className="overflow-hidden">
                <img
                  src="/Images/2.jpg"
                  alt=""
                  className="w-full h-60 object-cover group-hover:scale-110 transition duration-500"
                />
              </div>

              <div className="p-6">
                <div className="flex justify-between items-center">
                  <span className="bg-red-100 text-red-500 px-3 py-1 rounded-full text-sm">
                    Italian
                  </span>

                  <span className="font-bold text-xl text-orange-500">
                    ₹299
                  </span>
                </div>

                <h3 className="text-2xl font-bold mt-4">Margherita Pizza</h3>
                <p className="text-gray-500 mt-2">
                  Crispy crust loaded with mozzarella cheese.
                </p>

                <Link to="/order">
                  <button className="w-full mt-5 bg-orange-500 text-white py-3 rounded-xl hover:bg-orange-600">
                    Order Now
                  </button>
                </Link>
              </div>
            </div>

            {/* Card 3 */}

            <div className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-500">
              <div className="overflow-hidden">
                <img
                  src="/Images/3.jpg"
                  alt=""
                  className="w-full h-60 object-cover group-hover:scale-110 transition duration-500"
                />
              </div>

              <div className="p-6">
                <div className="flex justify-between items-center">
                  <span className="bg-yellow-100 text-yellow-600 px-3 py-1 rounded-full text-sm">
                    Special
                  </span>

                  <span className="font-bold text-xl text-orange-500">
                    ₹249
                  </span>
                </div>

                <h3 className="text-2xl font-bold mt-4">Chicken Biryani</h3>
                <p className="text-gray-500 mt-2">
                  Aromatic rice cooked with rich spices.
                </p>

                <Link to="/order">
                  <button className="w-full mt-5 bg-orange-500 text-white py-3 rounded-xl hover:bg-orange-600">
                    Order Now
                  </button>
                </Link>
              </div>
            </div>

            {/* Card 4 */}

            <div className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-500">
              <div className="overflow-hidden">
                <img
                  src="/Images/4.jpg"
                  alt=""
                  className="w-full h-60 object-cover group-hover:scale-110 transition duration-500"
                />
              </div>

              <div className="p-6">
                <div className="flex justify-between items-center">
                  <span className="bg-yellow-100 text-yellow-600 px-3 py-1 rounded-full text-sm">
                    Special
                  </span>

                  <span className="font-bold text-xl text-orange-500">
                    ₹249
                  </span>
                </div>

                <h3 className="text-2xl font-bold mt-4">Chicken Biryani</h3>
                <p className="text-gray-500 mt-2">
                  Aromatic rice cooked with rich spices.
                </p>

                <Link to="/order">
                  <button className="w-full mt-5 bg-orange-500 text-white py-3 rounded-xl hover:bg-orange-600">
                    Order Now
                  </button>
                </Link>
              </div>
            </div>

            {/* Card 5 */}

            <div className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-500">
              <div className="overflow-hidden">
                <img
                  src="/Images/5.jpg"
                  alt=""
                  className="w-full h-60 object-cover group-hover:scale-110 transition duration-500"
                />
              </div>

              <div className="p-6">
                <div className="flex justify-between items-center">
                  <span className="bg-yellow-100 text-yellow-600 px-3 py-1 rounded-full text-sm">
                    Special
                  </span>

                  <span className="font-bold text-xl text-orange-500">
                    ₹249
                  </span>
                </div>

                <h3 className="text-2xl font-bold mt-4">Chicken Biryani</h3>
                <p className="text-gray-500 mt-2">
                  Aromatic rice cooked with rich spices.
                </p>

                <Link to="/order">
                  <button className="w-full mt-5 bg-orange-500 text-white py-3 rounded-xl hover:bg-orange-600">
                    Order Now
                  </button>
                </Link>
              </div>
            </div>

            {/* Card 6 */}

            <div className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-500">
              <div className="overflow-hidden">
                <img
                  src="/Images/6.jpg"
                  alt=""
                  className="w-full h-60 object-cover group-hover:scale-110 transition duration-500"
                />
              </div>

              <div className="p-6">
                <div className="flex justify-between items-center">
                  <span className="bg-yellow-100 text-yellow-600 px-3 py-1 rounded-full text-sm">
                    Special
                  </span>

                  <span className="font-bold text-xl text-orange-500">
                    ₹249
                  </span>
                </div>

                <h3 className="text-2xl font-bold mt-4">Chicken Biryani</h3>
                <p className="text-gray-500 mt-2">
                  Aromatic rice cooked with rich spices.
                </p>

                <Link to="/order">
                  <button className="w-full mt-5 bg-orange-500 text-white py-3 rounded-xl hover:bg-orange-600">
                    Order Now
                  </button>
                </Link>
              </div>
            </div>

            {/* Card 7 */}

            <div className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-500">
              <div className="overflow-hidden">
                <img
                  src="/Images/7.jpg"
                  alt=""
                  className="w-full h-60 object-cover group-hover:scale-110 transition duration-500"
                />
              </div>

              <div className="p-6">
                <div className="flex justify-between items-center">
                  <span className="bg-yellow-100 text-yellow-600 px-3 py-1 rounded-full text-sm">
                    Special
                  </span>

                  <span className="font-bold text-xl text-orange-500">
                    ₹249
                  </span>
                </div>

                <h3 className="text-2xl font-bold mt-4">Chicken Biryani</h3>
                <p className="text-gray-500 mt-2">
                  Aromatic rice cooked with rich spices.
                </p>

                <button className="w-full mt-5 bg-orange-500 text-white py-3 rounded-xl hover:bg-orange-600">
                  Oredr Now
                </button>
              </div>
            </div>

            {/* Card 8 */}

            <div className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-500">
              <div className="overflow-hidden">
                <img
                  src="/Images/8.jpg"
                  alt=""
                  className="w-full h-60 object-cover group-hover:scale-110 transition duration-500"
                />
              </div>

              <div className="p-6">
                <div className="flex justify-between items-center">
                  <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-sm">
                    Chinese
                  </span>

                  <span className="font-bold text-xl text-orange-500">
                    ₹179
                  </span>
                </div>

                <h3 className="text-2xl font-bold mt-4">Hakka Noodles</h3>

                <p className="text-gray-500 mt-2">
                  Stir fried noodles with vegetables and sauces.
                </p>

                <Link to="/order">
                  <button className="w-full mt-5 bg-orange-500 text-white py-3 rounded-xl hover:bg-orange-600">
                    Order Now
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-5xl font-bold">Explore Food Categories</h2>

            <p className="text-gray-500 mt-4">Choose your favorite category</p>
          </div>
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <button
              onClick={() => setActiveCategory("veg")}
              className="px-6 py-3 rounded-full bg-orange-500 text-white"
            >
              Veg
            </button>

            <button
              onClick={() => setActiveCategory("nonveg")}
              className="px-6 py-3 rounded-full bg-orange-500 text-white"
            >
              Non Veg
            </button>

            <button
              onClick={() => setActiveCategory("fastfood")}
              className="px-6 py-3 rounded-full bg-orange-500 text-white"
            >
              Fast Food
            </button>

            <button
              onClick={() => setActiveCategory("drink")}
              className="px-6 py-3 rounded-full bg-orange-500 text-white"
            >
              Drinks
            </button>

            <button
              onClick={() => setActiveCategory("chocolate")}
              className="px-6 py-3 rounded-full bg-orange-500 text-white"
            >
              Chocolate
            </button>

            <button
              onClick={() => setActiveCategory("junkfood")}
              className="px-6 py-3 rounded-full bg-orange-500 text-white"
            >
              Junk Food
            </button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {foodData[activeCategory].map((food, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300"
              >
                <img
                  src={food.image}
                  alt={food.name}
                  className="w-full h-56 object-cover"
                />

                <div className="p-5">
                  <h3 className="text-xl font-bold">{food.name}</h3>

                  <div className="flex justify-between items-center mt-4">
                    <span className="text-orange-500 font-bold text-xl">
                      ₹{food.price}
                    </span>

                    <Link to="/order">
                      <button className="bg-orange-500 hover:bg-orange-300 text-white px-4 py-2 rounded-full">
                        Order
                      </button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 bg-gradient-to-b from-white to-orange-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-orange-500 font-semibold uppercase tracking-widest">
              Order Your Way
            </span>

            <h2 className="text-5xl font-bold mt-4">
              We Provide Online & Offline Orders
            </h2>

            <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
              Enjoy your favorite meals at home or visit our restaurant for an
              amazing dining experience.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-10">
            {/* Online Order */}

            <div className="group relative overflow-hidden rounded-[40px] shadow-2xl">
              <div className="absolute inset-0 bg-black/30 z-10"></div>

              <img
                src="/Images/1.jpg"
                alt=""
                className="w-full h-[500px] object-cover group-hover:scale-110 transition duration-700"
              />

              <div className="absolute z-20 bottom-10 left-10 text-white">
                <span className="bg-orange-500 px-4 py-2 rounded-full text-sm">
                  🚀 Fast Delivery
                </span>

                <h3 className="text-4xl font-bold mt-5">Order Food Online</h3>

                <p className="mt-4 max-w-md text-gray-200">
                  Get fresh and delicious meals delivered directly to your
                  doorstep.
                </p>

                <Link
                  to="/order"
                  className="inline-block mt-6 bg-orange-500 hover:bg-orange-600 px-8 py-4 rounded-full font-semibold transition"
                >
                  Order Online
                </Link>
              </div>
            </div>

            {/* Offline Order */}

            <div className="group relative overflow-hidden rounded-[40px] shadow-2xl">
              <div className="absolute inset-0 bg-black/30 z-10"></div>

              <img
                src="/Images/2.jpg"
                alt=""
                className="w-full h-[500px] object-cover group-hover:scale-110 transition duration-700"
              />

              <div className="absolute z-20 bottom-10 left-10 text-white">
                <span className="bg-green-500 px-4 py-2 rounded-full text-sm">
                  🍽️ Dine In
                </span>

                <h3 className="text-4xl font-bold mt-5">
                  Visit Our Restaurant
                </h3>

                <p className="mt-4 max-w-md text-gray-200">
                  Experience premium ambiance, fresh food, and unforgettable
                  taste.
                </p>

                <Link
                  to="/offline-order"
                  className="inline-block mt-6 bg-white text-black hover:bg-orange-500 hover:text-white px-8 py-4 rounded-full font-semibold transition"
                >
                  Visit Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-orange-500 font-semibold uppercase tracking-widest">
              Why Choose Us
            </span>

            <h2 className="text-5xl font-bold mt-4">
              Fresh Ingredients, Amazing Taste
            </h2>

            <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
              Every dish is prepared with premium ingredients, expert chefs, and
              a passion for unforgettable flavors.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Images */}

            <div className="relative">
              <img
                src="/Images/v7.jpg"
                alt=""
                className="rounded-[40px] shadow-2xl hover:scale-105 transition duration-700"
              />

              <img
                src="/Images/n7.jpg"
                alt=""
                className="absolute -bottom-8 -right-8 w-56 rounded-3xl shadow-2xl border-8 border-white hover:scale-110 transition duration-700"
              />
            </div>

            {/* Right Content */}

            <div>
              <h3 className="text-4xl font-bold leading-tight">
                Crafted With Fresh Ingredients & Love
              </h3>

              <p className="text-gray-600 mt-6 leading-8">
                Our chefs carefully select fresh vegetables, premium spices, and
                high-quality ingredients to create meals that are both healthy
                and delicious.
              </p>

              <div className="grid sm:grid-cols-2 gap-6 mt-10">
                <div className="group bg-orange-50 p-6 rounded-3xl hover:-translate-y-2 transition duration-300">
                  <h4 className="text-2xl font-bold text-orange-500">100%</h4>
                  <p className="mt-2 font-medium">Fresh Ingredients</p>
                </div>

                <div className="group bg-orange-50 p-6 rounded-3xl hover:-translate-y-2 transition duration-300">
                  <h4 className="text-2xl font-bold text-orange-500">50K+</h4>
                  <p className="mt-2 font-medium">Happy Customers</p>
                </div>

                <div className="group bg-orange-50 p-6 rounded-3xl hover:-translate-y-2 transition duration-300">
                  <h4 className="text-2xl font-bold text-orange-500">30+</h4>
                  <p className="mt-2 font-medium">Expert Chefs</p>
                </div>

                <div className="group bg-orange-50 p-6 rounded-3xl hover:-translate-y-2 transition duration-300">
                  <h4 className="text-2xl font-bold text-orange-500">24/7</h4>
                  <p className="mt-2 font-medium">Fast Service</p>
                </div>
              </div>

              <Link
                to="/about"
                className="inline-block mt-10 bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-full font-semibold transition duration-300"
              >
                Discover More
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-gradient-to-br from-orange-50 via-white to-red-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-orange-500 font-semibold uppercase tracking-widest">
              Customer Reviews
            </span>

            <h2 className="text-5xl font-bold mt-4">What Our Customers Say</h2>
            <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
              Thousands of food lovers trust RK Food for quality, taste and fast
              service.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Review 1 */}

            <div className="group bg-white/80 backdrop-blur-lg p-8 rounded-[35px] shadow-xl hover:-translate-y-3 transition duration-500">
              <div className="flex items-center gap-4">
                <img
                  src="/Images/1.jpg"
                  alt=""
                  className="w-16 h-16 rounded-full object-cover border-4 border-orange-200 group-hover:scale-110 transition duration-500"
                />

                <div>
                  <h3 className="font-bold text-xl">Priya Sharma</h3>
                  <p className="text-gray-500">Food Blogger</p>
                </div>
              </div>

              <div className="text-yellow-400 text-2xl mt-5">⭐⭐⭐⭐⭐</div>
              <p className="text-gray-600 mt-5 leading-8">
                RK Food serves some of the freshest and most delicious meals
                I've ever tried. The presentation and quality are absolutely
                amazing.
              </p>
            </div>

            {/* Review 2 */}

            <div className="group bg-white/80 backdrop-blur-lg p-8 rounded-[35px] shadow-xl hover:-translate-y-3 transition duration-500">
              <div className="flex items-center gap-4">
                <img
                  src="/Images/2.jpg"
                  alt=""
                  className="w-16 h-16 rounded-full object-cover border-4 border-orange-200 group-hover:scale-110 transition duration-500"
                />

                <div>
                  <h3 className="font-bold text-xl">Rahul Verma</h3>

                  <p className="text-gray-500">Regular Customer</p>
                </div>
              </div>
              <div className="text-yellow-400 text-2xl mt-5">⭐⭐⭐⭐⭐</div>

              <p className="text-gray-600 mt-5 leading-8">
                Fast delivery, great packaging and outstanding taste. Every
                order feels premium and worth every rupee.
              </p>
            </div>

            {/* Review 3 */}

            <div className="group bg-white/80 backdrop-blur-lg p-8 rounded-[35px] shadow-xl hover:-translate-y-3 transition duration-500">
              <div className="flex items-center gap-4">
                <img
                  src="/Images/3.jpg"
                  alt=""
                  className="w-16 h-16 rounded-full object-cover border-4 border-orange-200 group-hover:scale-110 transition duration-500"
                />

                <div>
                  <h3 className="font-bold text-xl">Anjali Patel</h3>
                  <p className="text-gray-500">Food Enthusiast</p>
                </div>
              </div>

              <div className="text-yellow-400 text-2xl mt-5">⭐⭐⭐⭐⭐</div>
              <p className="text-gray-600 mt-5 leading-8">
                The desserts and fast food collection are incredible. Beautiful
                website, excellent food and wonderful service.
              </p>
            </div>
          </div>

          {/* Bottom Stats */}

          <div className="grid md:grid-cols-4 gap-6 mt-20">
            <div className="bg-white p-8 rounded-3xl text-center shadow-lg hover:scale-105 transition duration-300">
              <h3 className="text-4xl font-bold text-orange-500">50K+</h3>
              <p className="text-gray-500 mt-2">Happy Customers</p>
            </div>

            <div className="bg-white p-8 rounded-3xl text-center shadow-lg hover:scale-105 transition duration-300">
              <h3 className="text-4xl font-bold text-orange-500">500+</h3>
              <p className="text-gray-500 mt-2">Food Items</p>
            </div>

            <div className="bg-white p-8 rounded-3xl text-center shadow-lg hover:scale-105 transition duration-300">
              <h3 className="text-4xl font-bold text-orange-500">4.9★</h3>
              <p className="text-gray-500 mt-2">Customer Rating</p>
            </div>

            <div className="bg-white p-8 rounded-3xl text-center shadow-lg hover:scale-105 transition duration-300">
              <h3 className="text-4xl font-bold text-orange-500">24/7</h3>
              <p className="text-gray-500 mt-2">Food Delivery</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 bg-black text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            {/* Left Side */}
            <div>
              <span className="bg-orange-500 px-5 py-2 rounded-full text-sm font-semibold">
                Premium Experience
              </span>

              <h2 className="text-5xl lg:text-6xl font-bold leading-tight mt-8">
                From Our Kitchen
                <span className="text-orange-500"> To Your Table</span>
              </h2>

              <p className="text-gray-400 text-lg leading-8 mt-8">
                Every meal starts with handpicked ingredients, expert chefs, and
                a commitment to delivering unforgettable taste. We don't just
                serve food, we create experiences.
              </p>

              <div className="grid grid-cols-2 gap-6 mt-12">
                <div className="border border-white/10 p-6 rounded-3xl bg-white/5 backdrop-blur-lg hover:-translate-y-2 transition duration-500">
                  <h3 className="text-4xl font-bold text-orange-500">15+</h3>
                  <p className="mt-3 text-gray-300">Years Experience</p>
                </div>

                <div className="border border-white/10 p-6 rounded-3xl bg-white/5 backdrop-blur-lg hover:-translate-y-2 transition duration-500">
                  <h3 className="text-4xl font-bold text-orange-500">100%</h3>
                  <p className="mt-3 text-gray-300">Fresh Ingredients</p>
                </div>
              </div>
            </div>

            {/* Right Side */}

            <div className="relative h-[600px]">
              <img
                src="/Images/8.jpg"
                alt=""
                className="absolute top-0 left-0 w-[65%] rounded-[40px] object-cover shadow-2xl hover:scale-105 transition duration-700"
              />

              <img
                src="/Images/11.jpg"
                alt=""
                className="absolute top-24 right-0 w-[50%] rounded-[40px] object-cover shadow-2xl hover:scale-105 transition duration-700"
              />

              <img
                src="/Images/20.jpg"
                alt=""
                className="absolute bottom-0 left-16 w-[60%] rounded-[40px] object-cover shadow-2xl hover:scale-105 transition duration-700"
              />

              {/* Floating Card */}

              <div className="absolute bottom-20 right-0 bg-white text-black p-6 rounded-3xl shadow-2xl hover:scale-105 transition duration-500">
                <h3 className="text-3xl font-bold text-orange-500">4.9★</h3>
                <p className="font-medium mt-2">Customer Satisfaction</p>
                <p className="text-gray-500 text-sm mt-2">
                  Trusted by thousands of food lovers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-28 bg-gradient-to-r from-orange-500 via-red-500 to-orange-600 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <div className="text-white">
              <span className="bg-white/20 backdrop-blur-md px-5 py-2 rounded-full text-sm font-semibold">
                📱 Mobile App Available
              </span>

              <h2 className="text-5xl lg:text-6xl font-bold mt-8 leading-tight">
                Food Ordering
                <br />
                Made Super Easy
              </h2>

              <p className="text-lg text-orange-100 mt-8 leading-8">
                Download the RK Food mobile app and enjoy lightning-fast
                ordering, exclusive discounts, real-time order tracking, secure
                payments and premium customer support.
              </p>

              {/* Features */}

              <div className="grid sm:grid-cols-2 gap-2 mt-10">
                <div className="bg-white/10 backdrop-blur-md p-5 rounded-2xl">
                  ⚡ Fast Delivery
                </div>

                <div className="bg-white/10 backdrop-blur-md p-5 rounded-2xl">
                  🎁 Exclusive Offers
                </div>

                <div className="bg-white/10 backdrop-blur-md p-5 rounded-2xl">
                  📍 Live Tracking
                </div>

                <div className="bg-white/10 backdrop-blur-md p-5 rounded-2xl">
                  💳 Secure Payments
                </div>
              </div>

              {/* Buttons */}

              <div className="flex flex-wrap gap-5 mt-10">
                <a
                  href="#"
                  className="bg-black text-white px-8 py-4 rounded-2xl hover:scale-105 transition duration-300"
                >
                  📲 Download App
                </a>

                <a
                  href="#"
                  className="bg-white text-black px-8 py-4 rounded-2xl hover:scale-105 transition duration-300"
                >
                  ▶ Watch Demo
                </a>
              </div>
            </div>

            {/* Right Images */}

            <div className="relative h-[650px] hidden lg:block">
              {/* Main Phone */}

              <img
                src="/Images/1.jpg"
                alt=""
                className="absolute left-1/2 -translate-x-1/2 w-[300px] rounded-xl hover:scale-105 transition duration-700 drop-shadow-2xl"
              />

              {/* Floating Food */}

              <img
                src="/Images/2.jpg"
                alt=""
                className="absolute top-10 left-0 w-36 rounded-xl hover:scale-110 transition duration-500"
              />

              <img
                src="/Images/3.jpg"
                alt=""
                className="absolute top-20 right-0 w-40 rounded-xl hover:scale-110 transition duration-500"
              />

              <img
                src="/Images/4.jpg"
                alt=""
                className="absolute bottom-20 left-5 w-44 rounded-xl hover:scale-110 transition duration-500"
              />

              <img
                src="/Images/d1.png"
                alt=""
                className="absolute bottom-10 right-5 w-32 rounded-xl hover:scale-110 transition duration-500"
              />

              {/* Floating Stats */}

              <div className="absolute -left-8 bg-white p-5 rounded-3xl shadow-2xl hover:scale-105 transition duration-300">
                <h3 className="text-3xl font-bold text-orange-500">50K+</h3>
                <p className="text-gray-500">Downloads</p>
              </div>

              <div className="absolute bottom-24 -right-8 bg-white p-5 rounded-3xl shadow-2xl hover:scale-105 transition duration-300">
                <h3 className="text-3xl font-bold text-orange-500">4.9★</h3>
                <p className="text-gray-500">App Rating</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-gray-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          {/* Heading */}

          <div className="text-center mb-12">
            <span className="text-orange-500 font-semibold uppercase tracking-widest">
              Delivery Coverage
            </span>

            <h2 className="text-5xl font-bold mt-4">
              We Deliver Across Major Cities
            </h2>

            <p className="text-gray-500 mt-5 max-w-2xl mx-auto">
              Fresh food, fast delivery and premium service. RK Food is
              expanding rapidly to serve customers everywhere.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Side */}

            <div>
              <img
                src="/Images/1.jpg"
                alt="Delivery"
                className="w-full h-[580px] hover:scale-105 transition duration-700"
              />
            </div>

            {/* Right Side */}

            <div>
              <h3 className="text-4xl font-bold leading-tight">
                Fast Delivery In Your City
              </h3>

              <p className="text-gray-600 mt-6 leading-8">
                Our delivery partners ensure that your favorite meals reach your
                doorstep hot, fresh and on time.
              </p>

              {/* Cities */}

              <div className="grid sm:grid-cols-2 gap-2 mt-10">
                <div className="bg-white p-5 rounded-3xl shadow-lg hover:-translate-y-2 transition duration-300">
                  📍 Pune
                </div>

                <div className="bg-white p-5 rounded-3xl shadow-lg hover:-translate-y-2 transition duration-300">
                  📍 Mumbai
                </div>

                <div className="bg-white p-5 rounded-3xl shadow-lg hover:-translate-y-2 transition duration-300">
                  📍 Delhi
                </div>

                <div className="bg-white p-5 rounded-3xl shadow-lg hover:-translate-y-2 transition duration-300">
                  📍 Bangalore
                </div>

                <div className="bg-white p-5 rounded-3xl shadow-lg hover:-translate-y-2 transition duration-300">
                  📍 Hyderabad
                </div>

                <div className="bg-white p-5 rounded-3xl shadow-lg hover:-translate-y-2 transition duration-300">
                  📍 Chennai
                </div>
              </div>

              {/* Stats */}

              <div className="grid grid-cols-3 gap-2 mt-8">
                <div className="bg-orange-500 text-white p-5 rounded-3xl text-center hover:scale-105 transition duration-300">
                  <h4 className="text-3xl font-bold">30+</h4>
                  <p className="text-sm mt-2">Cities</p>
                </div>

                <div className="bg-black text-white p-5 rounded-3xl text-center hover:scale-105 transition duration-300">
                  <h4 className="text-3xl font-bold">50K+</h4>
                  <p className="text-sm mt-2">Orders</p>
                </div>

                <div className="bg-green-500 text-white p-5 rounded-3xl text-center hover:scale-105 transition duration-300">
                  <h4 className="text-3xl font-bold">25 Min</h4>
                  <p className="text-sm mt-2">Average</p>
                </div>
              </div>

              {/* Button */}

              <a
                href="#"
                className="inline-block mt-6 bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-full font-semibold transition duration-300"
              >
                Check Availability
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-orange-500 font-semibold uppercase tracking-widest">
              Experience RK Food
            </span>

            <h2 className="text-5xl font-bold mt-4">
              More Than Just Food Delivery
            </h2>

            <p className="text-gray-500 mt-5 max-w-2xl mx-auto">
              We bring quality food, premium service and unforgettable dining
              experiences.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Card 1 */}

            <div className="group relative overflow-hidden rounded-[35px] h-[550px]">
              <img
                src="/Images/1.jpg"
                alt=""
                className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>

              <div className="absolute bottom-8 left-8 text-white">
                <h3 className="text-3xl font-bold">Premium Quality</h3>

                <p className="mt-3 text-gray-200">
                  Fresh ingredients sourced daily.
                </p>
              </div>
            </div>

            {/* Card 2 */}

            <div className="group relative overflow-hidden rounded-[35px] h-[550px]">
              <img
                src="/Images/2.jpg"
                alt=""
                className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
              <div className="absolute bottom-8 left-8 text-white">
                <h3 className="text-3xl font-bold">Fast Delivery</h3>

                <p className="mt-3 text-gray-200">
                  Hot & fresh food at your doorstep.
                </p>
              </div>
            </div>

            {/* Card 3 */}

            <div className="group relative overflow-hidden rounded-[35px] h-[550px]">
              <img
                src="/Images/3.jpg"
                alt=""
                className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
              <div className="absolute bottom-8 left-8 text-white">
                <h3 className="text-3xl font-bold">Expert Chefs</h3>

                <p className="mt-3 text-gray-200">
                  Crafted by experienced culinary experts.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
