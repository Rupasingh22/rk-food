import React, { useState } from "react";

function Order() {
  const [order, setOrder] = useState({
    name: "",
    phone: "",
    address: "",
    category: "",
    item: "",
    quantity: 1,
    note: "",
  });

  const handleChange = (e) => {
    setOrder({
      ...order,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(order);

    alert("Order Submitted Successfully!");
  };

  return (
    <section className="min-h-screen bg-black text-white py-32">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="text-6xl font-bold">
            Order <span className="text-orange-500">Now</span>
          </h1>

          <p className="text-gray-400 mt-4">
            Fill in your details and place your order instantly.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side */}

          <div>
            <img
              src="/Images/1.jpg"
              alt="Food"
              className="w-full max-w-lg rounded-xl mx-auto hover:scale-105 transition duration-700"
            />
          </div>

          {/* Right Side */}

          <form
            onSubmit={handleSubmit}
            className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-[35px] p-8"
          >
            <div className="space-y-5">
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={order.name}
                onChange={handleChange}
                className="w-full p-4 rounded-xl bg-black/30 border border-gray-700 outline-none"
                required
              />

              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={order.phone}
                onChange={handleChange}
                className="w-full p-4 rounded-xl bg-black/30 border border-gray-700 outline-none"
                required
              />

              <textarea
                name="address"
                placeholder="Delivery Address"
                value={order.address}
                onChange={handleChange}
                rows="3"
                className="w-full p-4 rounded-xl bg-black/30 border border-gray-700 outline-none"
                required
              />

              <select
                name="category"
                value={order.category}
                onChange={handleChange}
                className="w-full p-4 rounded-xl bg-black/30 border border-gray-700 outline-none"
                required
              >
                <option value="">Select Category</option>
                <option>Veg</option>
                <option>Non Veg</option>
                <option>Fast Food</option>
                <option>Drink</option>
                <option>Chocolate</option>
                <option>Junk Food</option>
              </select>

              <input
                type="text"
                name="item"
                placeholder="Food Item Name"
                value={order.item}
                onChange={handleChange}
                className="w-full p-4 rounded-xl bg-black/30 border border-gray-700 outline-none"
                required
              />

              <input
                type="number"
                name="quantity"
                min="1"
                value={order.quantity}
                onChange={handleChange}
                className="w-full p-4 rounded-xl bg-black/30 border border-gray-700 outline-none"
              />

              <textarea
                name="note"
                placeholder="Special Instructions (Optional)"
                value={order.note}
                onChange={handleChange}
                rows="3"
                className="w-full p-4 rounded-xl bg-black/30 border border-gray-700 outline-none"
              />

              <button
                type="submit"
                className="w-full bg-orange-500 hover:bg-orange-600 py-4 rounded-xl text-lg font-semibold transition"
              >
                Place Order
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Order;
