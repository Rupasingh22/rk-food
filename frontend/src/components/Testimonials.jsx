import React from "react";
import { motion } from "framer-motion";

const Testimonials = () => {
  const reviews = [
    {
      name: "Priya Singh",
      image: "/Images/2.jpg",
      review: "Loved the restaurant experience.",
    },
    {
      name: "Aman Verma",
      image: "/Images/3.jpg",
      review: "Fresh food every single time.",
    },
    {
      name: "Neha Gupta",
      image: "/Images/4.jpg",
      review: "Excellent customer service.",
    },
    {
      name: "Rohan Patel",
      image: "/Images/5.jpg",
      review: "Best catering service in town.",
    },
    {
      name: "Anjali Sharma",
      image: "/Images/6.jpg",
      review: "Fast delivery and premium packaging.",
    },
    {
      name: "Karan Mehta",
      image: "/Images/7.jpg",
      review: "Highly recommended food platform.",
    },
    {
      name: "Vikram Jain",
      image: "/Images/8.jpg",
      review: "Loved the healthy meal plans.",
    },
    {
      name: "Riya Kapoor",
      image: "/Images/9.jpg",
      review: "Great dining experience.",
    },
    {
      name: "Arjun Singh",
      image: "/Images/10.jpg",
      review: "Professional and reliable service.",
    },
    {
      name: "Sneha Roy",
      image: "/Images/11.jpg",
      review: "Fantastic quality and taste.",
    },
    {
      name: "Mohit Kumar",
      image: "/Images/12.jpg",
      review: "Always my first choice.",
    },
    {
      name: "Sakshi Gupta",
      image: "/Images/13.jpg",
      review: "Perfect dining experience.",
    },
    {
      name: "Aditya Singh",
      image: "/Images/14.jpg",
      review: "Food arrived hot and fresh.",
    },
    {
      name: "Pooja Verma",
      image: "/Images/15.jpg",
      review: "Amazing quality and service.",
    },
  ];
  const cardSizes = [
    "h-60",
    "h-40 self-center",
    "h-60",

    "h-40 self-center",
    "h-60",
    "h-40 self-center",

    "h-40 self-center",
    "h-60 ",
    "h-40 self-center",

    "h-60",
    "h-40 self-center",
    "h-60",

    "h-40 self-center",
    "h-60 ",
    "h-40 self-center",
  ];
  return (
    <>
      {/* Section 1 */}
      <section className="pt-40 pb-32 bg-black overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-24">
            <span className="text-orange-500 uppercase tracking-[6px] font-semibold">
              Customer Stories
            </span>

            <h1 className="text-6xl lg:text-7xl font-bold text-white mt-6">
              Trusted By
              <span className="text-orange-500"> Thousands</span>
            </h1>

            <p className="text-gray-400 max-w-3xl mx-auto mt-8 text-lg">
              Real experiences from customers who trust RK Food for quality,
              speed and unforgettable dining.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-8 mt-20">
            {reviews.map((item, index) => {
              const positions = [
                "top-0 left-0",
                "top-44 left-10",
                "top-80 left-0",
                "top-0 right-0",
                "top-44 right-10",
                "top-80 right-0",
                "top-16 left-1/2 -translate-x-1/2",
                "top-[380px] left-1/2 -translate-x-1/2",
                "bottom-[320px] left-1/2 -translate-x-1/2",
                "bottom-80 left-0",
                "bottom-40 left-10",
                "bottom-0 left-0",
                "bottom-80 right-0",
                "bottom-40 right-10",
                "bottom-0 right-0",
              ];

              return (
                <motion.div
                  key={index}
                  initial={{ y: -250, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.8,
                    delay: index * 0.15,
                  }}
                  whileHover={{
                    scale: 1.08,
                  }}
                  className={`
  bg-white
  rounded-3xl
  p-5
  shadow-2xl
  ${cardSizes[index]}
`}
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={item.image}
                      alt=""
                      className="w-14 h-14 rounded-full object-cover"
                    />

                    <div>
                      <h4 className="font-bold">{item.name}</h4>

                      <div className="text-orange-500 text-sm">⭐⭐⭐⭐⭐</div>
                    </div>
                  </div>

                  <p className="text-gray-500 mt-4 text-sm leading-6">
                    {item.review}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 2 */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <span className="text-orange-500 uppercase tracking-[5px] font-semibold">
              Rating Analytics
            </span>

            <h2 className="text-5xl lg:text-6xl font-bold mt-6">
              What Our Customers Say
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left */}

            <div>
              <h3 className="text-8xl font-bold text-orange-500">4.9</h3>

              <p className="text-2xl mt-3">Average Customer Rating</p>

              <div className="text-4xl mt-4">⭐⭐⭐⭐⭐</div>

              <p className="text-gray-500 mt-8 leading-8">
                Based on thousands of verified customer reviews collected from
                food delivery, catering and reservation services.
              </p>
            </div>

            {/* Right */}

            <div className="space-y-8">
              <div>
                <div className="flex justify-between mb-2">
                  <span>Food Quality</span>
                  <span>98%</span>
                </div>

                <div className="h-4 bg-gray-200 rounded-full">
                  <div className="h-4 bg-orange-500 rounded-full w-[98%]"></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <span>Delivery Speed</span>
                  <span>96%</span>
                </div>

                <div className="h-4 bg-gray-200 rounded-full">
                  <div className="h-4 bg-orange-500 rounded-full w-[96%]"></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <span>Customer Support</span>
                  <span>97%</span>
                </div>

                <div className="h-4 bg-gray-200 rounded-full">
                  <div className="h-4 bg-orange-500 rounded-full w-[97%]"></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <span>Overall Experience</span>
                  <span>99%</span>
                </div>

                <div className="h-4 bg-gray-200 rounded-full">
                  <div className="h-4 bg-orange-500 rounded-full w-[99%]"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Testimonials;
