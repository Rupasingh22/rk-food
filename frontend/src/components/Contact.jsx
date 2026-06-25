import React from "react";

function Contact() {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-40 pb-28 bg-black text-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <span className="text-orange-500 uppercase tracking-[6px] font-semibold">
            Contact Us
          </span>

          <h1 className="text-6xl lg:text-7xl font-bold mt-8">
            Let's Start A<span className="text-orange-500"> Conversation</span>
          </h1>

          <p className="max-w-3xl mx-auto mt-8 text-gray-400 text-lg leading-8">
            Have questions about our food services, catering solutions or
            reservations? Our team is always ready to assist you.
          </p>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white shadow-xl rounded-[35px] p-10 text-center hover:-translate-y-2 transition">
              <div className="text-5xl mb-5">📞</div>
              <h3 className="text-2xl font-bold">Phone Number</h3>
              <p className="text-gray-500 mt-4">+91 98765 43210</p>
            </div>

            <div className="bg-white shadow-xl rounded-[35px] p-10 text-center hover:-translate-y-2 transition">
              <div className="text-5xl mb-5">📧</div>
              <h3 className="text-2xl font-bold">Email Address</h3>
              <p className="text-gray-500 mt-4">info@rkfood.com</p>
            </div>

            <div className="bg-white shadow-xl rounded-[35px] p-10 text-center hover:-translate-y-2 transition">
              <div className="text-5xl mb-5">📍</div>
              <h3 className="text-2xl font-bold">Location</h3>
              <p className="text-gray-500 mt-4">Pune, Maharashtra, India</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-32 bg-black text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-orange-500 uppercase tracking-[5px] font-semibold">
                Get In Touch
              </span>

              <h2 className="text-5xl lg:text-6xl font-bold mt-6">
                Send Us A Message
              </h2>

              <p className="text-gray-400 mt-8 leading-8">
                Fill out the form and our team will get back to you as soon as
                possible.
              </p>
            </div>

            <div className="bg-white text-black rounded-[40px] p-10 shadow-2xl">
              <div className="space-y-5">
                <input
                  type="text"
                  placeholder="Full Name"
                  className="w-full border border-gray-200 rounded-2xl px-5 py-4 outline-none focus:border-orange-500"
                />

                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full border border-gray-200 rounded-2xl px-5 py-4 outline-none focus:border-orange-500"
                />

                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="w-full border border-gray-200 rounded-2xl px-5 py-4 outline-none focus:border-orange-500"
                />

                <input
                  type="text"
                  placeholder="Subject"
                  className="w-full border border-gray-200 rounded-2xl px-5 py-4 outline-none focus:border-orange-500"
                />

                <textarea
                  rows="5"
                  placeholder="Your Message"
                  className="w-full border border-gray-200 rounded-2xl px-5 py-4 outline-none focus:border-orange-500"
                ></textarea>

                <button className="w-full bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-2xl font-semibold">
                  Send Message
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Business Hours */}
      <section className="py-28 bg-[#fafafa]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="bg-orange-300 rounded-[40px] shadow-xl p-12">
            <h2 className="text-5xl font-bold text-center mb-12">
              Business Hours
            </h2>

            <div className="grid md:grid-cols-2 gap-8 text-lg">
              <div className="flex justify-between border-b pb-4">
                <span>Monday - Friday</span>
                <span>09:00 AM - 10:00 PM</span>
              </div>

              <div className="flex justify-between border-b pb-4">
                <span>Saturday</span>
                <span>10:00 AM - 11:00 PM</span>
              </div>

              <div className="flex justify-between border-b pb-4">
                <span>Sunday</span>
                <span>10:00 AM - 09:00 PM</span>
              </div>

              <div className="flex justify-between border-b pb-4">
                <span>Support</span>
                <span>24/7 Available</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="py-28 bg-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="rounded-[40px] overflow-hidden">
            <iframe
              title="map"
              src="https://www.google.com/maps/embed?pb="
              className="w-full h-[500px]"
            ></iframe>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 bg-orange-500 text-white text-center">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-6xl font-bold">Ready To Connect With Us?</h2>

          <p className="mt-8 text-xl">
            Our team is available to answer all your questions.
          </p>

          <button className="mt-10 bg-black hover:bg-gray-800 text-white px-10 py-4 rounded-full font-semibold">
            Contact Now
          </button>
        </div>
      </section>
    </>
  );
}

export default Contact;
