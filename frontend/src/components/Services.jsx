import { Link } from "react-router-dom";

function Service() {
  const services = [
    {
      title: "Online Food Ordering",
      image: "/Images/1.jpg",
    },
    {
      title: "Express Delivery",
      image: "/Images/2.jpg",
    },
    {
      title: "Table Reservation",
      image: "/Images/3.jpg",
    },
    {
      title: "Event Catering",
      image: "/Images/4.jpg",
    },
    {
      title: "Corporate Dining",
      image: "/Images/5.jpg",
    },
    {
      title: "Healthy Meal Plans",
      image: "/Images/6.jpg",
    },
    {
      title: "Personal Chef",
      image: "/Images/7.jpg",
    },
    {
      title: "Mobile App Ordering",
      image: "/Images/8.jpg",
    },
  ];

  return (
    <>
      <section className="pt-40 pb-28 bg-black text-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <span className="text-orange-500 uppercase tracking-[6px] font-semibold">
            Our Services
          </span>

          <h1 className="text-6xl lg:text-7xl font-bold mt-8">
            Food Solutions
            <span className="text-orange-500"> Beyond Delivery</span>
          </h1>

          <p className="max-w-3xl mx-auto mt-8 text-gray-400 text-lg leading-8">
            RK Food offers complete food solutions including online ordering,
            catering, corporate meal management, event dining and personalized
            food experiences.
          </p>

          <button className="mt-10 bg-orange-500 hover:bg-orange-600 px-8 py-4 rounded-full font-semibold transition">
            Explore Services
          </button>
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="group overflow-hidden rounded-[35px] shadow-xl bg-white hover:-translate-y-3 transition duration-500"
              >
                <div className="overflow-hidden">
                  <img
                    src={service.image}
                    alt=""
                    className="w-full h-64 object-cover group-hover:scale-110 transition duration-700"
                  />
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-bold">{service.title}</h3>

                  <button className="mt-5 text-orange-500 font-semibold">
                    Learn More →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <img
              src="/Images/v1.jpg"
              alt=""
              className="rounded-[40px] h-[500px]hover:scale-105 transition duration-700"
            />

            <div>
              <span className="text-orange-500 text-3xl font-semibold">
                Featured Service
              </span>

              <h2 className="text-5xl font-bold mt-6">
                Premium Catering Solutions
              </h2>

              <p className="text-gray-500 mt-6 leading-8">
                From weddings and corporate events to private parties, RK Food
                provides customized catering experiences.
              </p>

              <button className="mt-8 bg-orange-500 text-white px-8 py-4 rounded-full">
                Book Catering
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 bg-black text-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-20">How It Works</h2>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              "Choose Service",
              "Place Request",
              "We Prepare",
              "Enjoy Experience",
            ].map((step, index) => (
              <div
                key={index}
                className="bg-white/5 p-8 rounded-3xl text-center"
              >
                <div className="text-5xl font-bold text-orange-500">
                  0{index + 1}
                </div>

                <h3 className="text-2xl mt-6 font-semibold">{step}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 bg-gradient-to-b from-black via-zinc-950 to-black text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-orange-500 uppercase tracking-[5px] font-semibold">
              Meet Our Experts
            </span>

            <h2 className="text-5xl md:text-6xl font-bold mt-4">
              Our Master Chefs
            </h2>

            <p className="text-gray-400 mt-6 max-w-3xl mx-auto">
              Behind every delicious dish is a passionate chef. Our team
              combines creativity, experience and world-class culinary
              expertise.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                name: "Chef Alexander",
                role: "Executive Chef",
                image: "/Images/chef1.jpg",
              },
              {
                name: "Chef Sophia",
                role: "Italian Specialist",
                image: "/Images/chef2.jpg",
              },
              {
                name: "Chef William",
                role: "Grill Master",
                image: "/Images/chef3.jpg",
              },
              {
                name: "Chef Emma",
                role: "Dessert Expert",
                image: "/Images/chef4.jpg",
              },
              {
                name: "Chef Noah",
                role: "Seafood Specialist",
                image: "/Images/chef5.jpg",
              },
              {
                name: "Chef Olivia",
                role: "Veg Cuisine Expert",
                image: "/Images/chef6.jpg",
              },
              {
                name: "Chef James",
                role: "Fast Food Master",
                image: "/Images/chef7.jpg",
              },
              {
                name: "Chef Charlotte",
                role: "Chocolate Artist",
                image: "/Images/chef1.jpg",
              },
            ].map((chef, index) => (
              <div
                key={index}
                className="group relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-[30px] overflow-hidden hover:-translate-y-3 duration-500"
              >
                <div className="overflow-hidden">
                  <img
                    src={chef.image}
                    alt={chef.name}
                    className="w-full h-[380px] object-cover group-hover:scale-110 duration-700"
                  />
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>

                <div className="absolute bottom-0 left-0 p-6 w-full">
                  <h3 className="text-2xl font-bold">{chef.name}</h3>

                  <p className="text-orange-500 mt-1">{chef.role}</p>

                  <div className="mt-4 w-0 group-hover:w-full h-[2px] bg-orange-500 duration-500"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-28 bg-black text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}

            <div>
              <span className="text-orange-500 uppercase tracking-[5px] font-semibold">
                Exclusive Benefits
              </span>

              <h2 className="text-5xl lg:text-6xl font-bold mt-6 leading-tight">
                Premium Offers For
                <span className="block text-orange-500">
                  Our Loyal Customers
                </span>
              </h2>

              <p className="text-gray-400 text-lg leading-8 mt-8">
                Unlock exclusive dining privileges, priority deliveries,
                complimentary upgrades and seasonal offers designed for
                customers who expect more than just food delivery.
              </p>

              <div className="mt-10 space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                  <p className="text-lg">Priority Delivery Access</p>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                  <p className="text-lg">Exclusive Seasonal Menus</p>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                  <p className="text-lg">Complimentary Premium Upgrades</p>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                  <p className="text-lg">Members-Only Dining Rewards</p>
                </div>
              </div>

              <button className="mt-12 px-8 py-4 bg-orange-500 hover:bg-orange-600 rounded-full font-semibold transition">
                Explore Benefits
              </button>
            </div>

            {/* Right Side */}

            <div className="grid grid-cols-2 gap-6">
              <div className="bg-white/5 border border-white/10 rounded-[30px] p-8 backdrop-blur-lg hover:-translate-y-2 transition duration-500">
                <span className="text-orange-500 text-sm uppercase">
                  Member Reward
                </span>

                <h3 className="text-5xl font-bold mt-4">25%</h3>

                <p className="text-gray-400 mt-3">Savings on Premium Orders</p>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-[30px] p-8 mt-12 backdrop-blur-lg hover:-translate-y-2 transition duration-500">
                <span className="text-orange-500 text-sm uppercase">
                  Delivery
                </span>

                <h3 className="text-5xl font-bold mt-4">Free</h3>

                <p className="text-gray-400 mt-3">On Selected Services</p>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-[30px] p-8 backdrop-blur-lg hover:-translate-y-2 transition duration-500">
                <span className="text-orange-500 text-sm uppercase">
                  Loyalty Club
                </span>

                <h3 className="text-5xl font-bold mt-4">VIP</h3>

                <p className="text-gray-400 mt-3">Access Premium Benefits</p>
              </div>

              <div className="bg-gradient-to-br from-orange-500 to-red-500 rounded-[30px] p-8 hover:-translate-y-2 transition duration-500">
                <span className="text-sm uppercase">Limited Access</span>

                <h3 className="text-5xl font-bold mt-4">Gold</h3>

                <p className="mt-3 text-orange-100">
                  Premium Membership Program
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-12 bg-orange-500 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <h3 className="text-4xl font-bold">50K+</h3>
              <p>Customers</p>
            </div>

            <div className="text-center">
              <h3 className="text-4xl font-bold">30+</h3>
              <p>Cities</p>
            </div>

            <div className="text-center">
              <h3 className="text-4xl font-bold">500+</h3>
              <p>Partners</p>
            </div>

            <div className="text-center">
              <h3 className="text-4xl font-bold">4.9★</h3>
              <p>Rating</p>
            </div>
          </div>
        </div>
      </section>
      <section className="py-28 bg-black text-white text-center">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-6xl font-bold">
            Ready To Experience
            <span className="text-orange-500"> RK Food?</span>
          </h2>

          <p className="text-gray-400 mt-8">
            Discover premium food services tailored to your needs.
          </p>

          <button className="mt-10 bg-orange-500 px-10 py-4 rounded-full font-semibold">
            Get Started Today
          </button>
        </div>
      </section>
      <section className="py-32 bg-[#fafafa] overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          {/* Heading */}

          <div className="text-center mb-20">
            <span className="text-orange-500 uppercase tracking-[4px] font-semibold">
              Expert Team
            </span>

            <h2 className="text-5xl lg:text-6xl font-bold mt-5">
              Professionals Behind
              <span className="text-orange-500"> Every Meal</span>
            </h2>

            <p className="text-gray-500 max-w-3xl mx-auto mt-6 text-lg leading-8">
              Our success is powered by experienced chefs, hospitality experts,
              delivery specialists and customer service professionals who ensure
              exceptional quality in every order.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-8">
            {/* Left Large Card */}

            <div className="lg:col-span-5">
              <div className="group relative overflow-hidden rounded-[40px] h-[650px]">
                <img
                  src="/Images/1.jpg"
                  alt=""
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>

                <div className="absolute bottom-10 left-10 text-white">
                  <span className="text-orange-400 text-sm uppercase tracking-widest">
                    Executive Chef
                  </span>

                  <h3 className="text-4xl font-bold mt-3">
                    Master Culinary Expert
                  </h3>

                  <p className="mt-4 text-gray-300 max-w-sm">
                    Leading our kitchen operations with years of experience in
                    premium dining and food innovation.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Side */}

            <div className="lg:col-span-7 grid md:grid-cols-2 gap-8">
              <div className="bg-white p-8 rounded-[35px] shadow-lg hover:-translate-y-2 transition duration-500">
                <div className="text-5xl mb-6">👨‍🍳</div>

                <h3 className="text-2xl font-bold">Certified Chefs</h3>

                <p className="text-gray-500 mt-4 leading-7">
                  Professionally trained culinary experts ensuring premium taste
                  and consistent quality.
                </p>
              </div>

              <div className="bg-white p-8 rounded-[35px] shadow-lg hover:-translate-y-2 transition duration-500">
                <div className="text-5xl mb-6">🚚</div>

                <h3 className="text-2xl font-bold">Delivery Specialists</h3>

                <p className="text-gray-500 mt-4 leading-7">
                  Dedicated delivery teams focused on speed, safety and customer
                  satisfaction.
                </p>
              </div>

              <div className="bg-white p-8 rounded-[35px] shadow-lg hover:-translate-y-2 transition duration-500">
                <div className="text-5xl mb-6">🎓</div>

                <h3 className="text-2xl font-bold">Industry Certified</h3>

                <p className="text-gray-500 mt-4 leading-7">
                  Staff trained according to food safety, hygiene and
                  hospitality standards.
                </p>
              </div>

              <div className="bg-black text-white p-8 rounded-[35px] hover:-translate-y-2 transition duration-500">
                <div className="text-5xl mb-6">⭐</div>

                <h3 className="text-2xl font-bold">Service Excellence</h3>

                <p className="text-gray-300 mt-4 leading-7">
                  Every team member is committed to delivering exceptional
                  customer experiences.
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Stats */}

          <div className="grid md:grid-cols-4 gap-6 mt-16">
            <div className="bg-white rounded-3xl p-8 text-center shadow-lg">
              <h3 className="text-5xl font-bold text-orange-500">150+</h3>
              <p className="text-gray-500 mt-3">Professional Staff</p>
            </div>

            <div className="bg-white rounded-3xl p-8 text-center shadow-lg">
              <h3 className="text-5xl font-bold text-orange-500">50+</h3>
              <p className="text-gray-500 mt-3">Certified Chefs</p>
            </div>

            <div className="bg-white rounded-3xl p-8 text-center shadow-lg">
              <h3 className="text-5xl font-bold text-orange-500">24/7</h3>
              <p className="text-gray-500 mt-3">Support Team</p>
            </div>

            <div className="bg-white rounded-3xl p-8 text-center shadow-lg">
              <h3 className="text-5xl font-bold text-orange-500">99%</h3>
              <p className="text-gray-500 mt-3">Customer Satisfaction</p>
            </div>
          </div>
        </div>
      </section>
      <section className="py-32 bg-black text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Side Image */}

            <div className="relative py-12">
              <div className="absolute inset-0 bg-orange-500 blur-[150px] opacity-30"></div>

              <img
                src="/Images/20.jpg"
                alt=""
                className="relative z-10 w-full max-w-lg mx-auto hover:scale-105 transition duration-700"
              />

              {/* Floating Card 1 */}

              <div className="absolute -top-6 left-6 bg-white text-black p-5 rounded-3xl shadow-2xl z-20">
                <h3 className="text-3xl font-bold text-orange-500">30 Min</h3>

                <p className="text-gray-500">Average Delivery</p>
              </div>

              {/* Floating Card 2 */}

              <div className="absolute -bottom-6 right-6 bg-orange-500 p-5 rounded-3xl shadow-2xl z-20">
                <h3 className="text-3xl font-bold">99%</h3>

                <p>On-Time Orders</p>
              </div>
            </div>

            {/* Right Side Content */}

            <div>
              <span className="text-orange-500 uppercase tracking-[5px] font-semibold">
                Fast Delivery
              </span>

              <h2 className="text-5xl lg:text-6xl font-bold mt-6 leading-tight">
                Fresh Food At Your Doorstep
                <span className="block text-orange-500">Within 30 Minutes</span>
              </h2>

              <p className="text-gray-400 text-lg mt-8 leading-8">
                Our advanced delivery network, trained riders and smart routing
                technology ensure your food arrives hot, fresh and exactly when
                you need it.
              </p>

              {/* Features */}

              <div className="space-y-6 mt-10">
                <div className="flex items-center gap-4">
                  <div className="w-4 h-4 rounded-full bg-orange-500"></div>

                  <p className="text-lg">Real-Time Order Tracking</p>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-4 h-4 rounded-full bg-orange-500"></div>

                  <p className="text-lg">Dedicated Delivery Professionals</p>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-4 h-4 rounded-full bg-orange-500"></div>

                  <p className="text-lg">Temperature-Controlled Packaging</p>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-4 h-4 rounded-full bg-orange-500"></div>

                  <p className="text-lg">Guaranteed Freshness On Arrival</p>
                </div>
              </div>

              {/* Button */}
              <Link to="/order">
                <button className="mt-12 bg-orange-500 hover:bg-orange-600 px-8 py-4 rounded-full font-semibold transition duration-300">
                  Start Ordering
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section className="py-32 bg-gradient-to-b from-white to-orange-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Side */}

            <div>
              <span className="text-orange-500 uppercase tracking-[5px] font-semibold">
                Table Reservation
              </span>

              <h2 className="text-5xl lg:text-6xl font-bold mt-6 leading-tight">
                Book Your Table
                <span className="block text-orange-500">
                  30 Minutes Before Arrival
                </span>
              </h2>

              <p className="text-gray-600 text-lg mt-8 leading-8">
                Skip the waiting line and reserve your preferred table before
                reaching the restaurant. Enjoy a seamless dining experience with
                priority seating and personalized service.
              </p>

              {/* Features */}

              <div className="grid sm:grid-cols-2 gap-5 mt-10">
                <div className="bg-white p-5 rounded-2xl shadow-lg">
                  <h3 className="font-bold text-xl">⚡ Instant Confirmation</h3>
                </div>

                <div className="bg-white p-5 rounded-2xl shadow-lg">
                  <h3 className="font-bold text-xl">🪑 Priority Seating</h3>
                </div>

                <div className="bg-white p-5 rounded-2xl shadow-lg">
                  <h3 className="font-bold text-xl">👨‍👩‍👧 Family Tables</h3>
                </div>

                <div className="bg-white p-5 rounded-2xl shadow-lg">
                  <h3 className="font-bold text-xl">🎉 Event Reservations</h3>
                </div>
              </div>
            </div>

            {/* Right Side Booking Card */}

            <div className="relative">
              <div className="bg-white rounded-[40px] shadow-2xl p-10">
                <h3 className="text-3xl font-bold mb-8">Reserve A Table</h3>

                <div className="space-y-5">
                  <input
                    type="text"
                    placeholder="Your Name"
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

                  <div className="grid grid-cols-2 gap-4">
                    <input
                      type="date"
                      className="border border-gray-200 rounded-2xl px-5 py-4 outline-none focus:border-orange-500"
                    />

                    <input
                      type="time"
                      className="border border-gray-200 rounded-2xl px-5 py-4 outline-none focus:border-orange-500"
                    />
                  </div>

                  <select className="w-full border border-gray-200 rounded-2xl px-5 py-4 outline-none focus:border-orange-500">
                    <option>Number Of Guests</option>
                    <option>2 Guests</option>
                    <option>4 Guests</option>
                    <option>6 Guests</option>
                    <option>8 Guests</option>
                    <option>10+ Guests</option>
                  </select>

                  <button className="w-full bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-2xl font-semibold text-lg transition duration-300">
                    Book Now
                  </button>
                </div>
              </div>

              {/* Floating Badge */}

              <div className="absolute -top-5 -right-5 bg-black text-white px-6 py-4 rounded-2xl shadow-xl">
                <h4 className="text-2xl font-bold text-orange-500">30 Min</h4>

                <p className="text-sm">Advance Booking</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Service;
