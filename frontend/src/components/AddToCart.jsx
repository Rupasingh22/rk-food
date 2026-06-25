import React, { useState } from "react";
import { FaTrash } from "react-icons/fa";

function AddToCart() {

  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "Cheese Burger",
      price: 199,
      quantity: 1,
      image: "/Images/1.jpg",
    },
    {
      id: 2,
      name: "Italian Pizza",
      price: 299,
      quantity: 2,
      image: "/Images/3.jpg",
    },
    {
      id: 3,
      name: "Indian Chicken",
      price: 299,
      quantity: 2,
      image: "/Images/n3.jpg",
    },
    
  ]);

  const increaseQty = (id) => {
    setCartItems(
      cartItems.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decreaseQty = (id) => {
    setCartItems(
      cartItems.map((item) =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  const removeItem = (id) => {
    setCartItems(cartItems.filter((item) => item.id !== id));
  };

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const deliveryCharge = 50;
  const gst = Math.floor(subtotal * 0.05);

  const grandTotal =
    subtotal + deliveryCharge + gst;

  return (
    <section className="min-h-screen bg-black text-white py-32">

      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center mb-16">

          <h1 className="text-6xl font-bold">
            Your <span className="text-orange-500">Cart</span>
          </h1>

          <p className="text-gray-400 mt-4">
            Review your selected food items.
          </p>

        </div>

        <div className="grid lg:grid-cols-3 gap-10">

          {/* Cart Items */}

          <div className="lg:col-span-2 space-y-6">

            {cartItems.map((item) => (

              <div
                key={item.id}
                className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-3xl p-5 flex flex-col md:flex-row items-center gap-5"
              >

                <img
                  src={item.image}
                  alt=""
                  className="w-32 h-32 object-cover rounded-2xl"
                />

                <div className="flex-1">

                  <h3 className="text-2xl font-bold">
                    {item.name}
                  </h3>

                  <p className="text-orange-500 text-xl mt-2">
                    ₹{item.price}
                  </p>

                </div>

                {/* Qty */}

                <div className="flex items-center gap-3">

                  <button
                    onClick={() =>
                      decreaseQty(item.id)
                    }
                    className="w-10 h-10 bg-gray-800 rounded-full"
                  >
                    -
                  </button>

                  <span className="text-xl">
                    {item.quantity}
                  </span>

                  <button
                    onClick={() =>
                      increaseQty(item.id)
                    }
                    className="w-10 h-10 bg-orange-500 rounded-full"
                  >
                    +
                  </button>

                </div>

                {/* Remove */}

                <button
                  onClick={() =>
                    removeItem(item.id)
                  }
                  className="text-red-500 text-xl"
                >
                  <FaTrash />
                </button>

              </div>

            ))}

          </div>

          {/* Summary */}

          <div>

            <div className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-3xl p-8 sticky top-28">

              <h2 className="text-3xl font-bold mb-8">
                Order Summary
              </h2>

              <div className="space-y-4">

                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>₹{subtotal}</span>
                </div>

                <div className="flex justify-between">
                  <span>Delivery</span>
                  <span>₹{deliveryCharge}</span>
                </div>

                <div className="flex justify-between">
                  <span>GST</span>
                  <span>₹{gst}</span>
                </div>

                <hr className="border-gray-700" />

                <div className="flex justify-between text-2xl font-bold">

                  <span>Total</span>

                  <span className="text-orange-500">
                    ₹{grandTotal}
                  </span>

                </div>

              </div>

              {/* Coupon */}

              <input
                type="text"
                placeholder="Coupon Code"
                className="w-full mt-8 p-4 rounded-xl bg-black/30 border border-gray-700 outline-none"
              />

              <button className="w-full mt-4 bg-orange-500 hover:bg-orange-600 py-4 rounded-xl font-semibold">

                Apply Coupon

              </button>

              <button className="w-full mt-6 bg-white text-black hover:bg-gray-200 py-4 rounded-xl font-bold">

                Proceed To Checkout

              </button>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default AddToCart;