import { motion } from "framer-motion";
import { FaGoogle, FaUserPlus } from "react-icons/fa";

function Register() {
  return (
    <section className="min-h-screen bg-black overflow-hidden">
      <div className="grid lg:grid-cols-2 min-h-screen">
        {/* LEFT SIDE */}

        <div className="relative hidden lg:flex items-center justify-center px-12">
          {/* Glow Effects */}

          <div className="absolute w-96 h-96 bg-orange-500/20 blur-[140px] rounded-full top-20 left-20"></div>

          <div className="absolute w-80 h-80 bg-orange-400/20 blur-[120px] rounded-full bottom-20 right-20"></div>

          <div className="relative z-10 max-w-xl">
            <span className="text-orange-500 uppercase tracking-[5px] font-semibold">
              Join RK Food
            </span>

            <h1 className="text-6xl font-bold text-white mt-6 leading-tight">
              Create Your Premium Food Experience
            </h1>

            <p className="text-gray-400 mt-8 text-lg leading-8">
              Join thousands of food lovers enjoying fast delivery, premium
              dining, exclusive discounts and seamless reservations.
            </p>

            {/* Benefits */}

            <div className="space-y-6 mt-12">
              <div className="flex items-center gap-4 text-white">
                <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                Priority Food Delivery
              </div>

              <div className="flex items-center gap-4 text-white">
                <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                Exclusive Member Discounts
              </div>

              <div className="flex items-center gap-4 text-white">
                <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                Online Table Reservation
              </div>

              <div className="flex items-center gap-4 text-white">
                <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                Premium Customer Support
              </div>
            </div>

            {/* Floating Stats */}

            <div className="grid grid-cols-2 gap-6 mt-12">
              <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-3xl p-6"
              >
                <h3 className="text-4xl font-bold text-orange-500">50K+</h3>

                <p className="text-gray-300 mt-2">Happy Customers</p>
              </motion.div>

              <motion.div
                animate={{ y: [0, 15, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-3xl p-6"
              >
                <h3 className="text-4xl font-bold text-orange-500">4.9★</h3>

                <p className="text-gray-300 mt-2">Average Rating</p>
              </motion.div>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}

        <div className="flex items-center justify-center p-6">
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="w-full max-w-lg bg-white/10 backdrop-blur-xl border border-white/10 rounded-[40px] p-10"
          >
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 rounded-full bg-orange-500 flex items-center justify-center text-white text-3xl">
                <FaUserPlus />
              </div>
            </div>

            <h2 className="text-4xl font-bold text-center text-white">
              Create Account
            </h2>

            <p className="text-gray-400 text-center mt-3">
              Start your journey with RK Food
            </p>

            {/* Inputs */}

            <div className="space-y-5 mt-10">
              <input
                type="text"
                placeholder="Full Name"
                className="w-full px-5 py-4 rounded-2xl bg-white/10 border border-white/10 text-white outline-none"
              />

              <input
                type="email"
                placeholder="Email Address"
                className="w-full px-5 py-4 rounded-2xl bg-white/10 border border-white/10 text-white outline-none"
              />

              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full px-5 py-4 rounded-2xl bg-white/10 border border-white/10 text-white outline-none"
              />

              <input
                type="password"
                placeholder="Password"
                className="w-full px-5 py-4 rounded-2xl bg-white/10 border border-white/10 text-white outline-none"
              />

              <input
                type="password"
                placeholder="Confirm Password"
                className="w-full px-5 py-4 rounded-2xl bg-white/10 border border-white/10 text-white outline-none"
              />
            </div>

            {/* Terms */}

            <label className="flex items-center gap-3 mt-6 text-gray-400 text-sm">
              <input type="checkbox" />I agree to Terms & Conditions
            </label>

            {/* Button */}

            <button className="w-full mt-8 py-4 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-semibold transition">
              Create Account
            </button>

            {/* Divider */}

            <div className="flex items-center gap-4 my-8">
              <div className="flex-1 h-px bg-white/10"></div>

              <span className="text-gray-400">OR</span>

              <div className="flex-1 h-px bg-white/10"></div>
            </div>

            {/* Google */}

            <button className="w-full py-4 rounded-2xl bg-white text-black flex items-center justify-center gap-3 font-semibold">
              <FaGoogle />
              Continue With Google
            </button>

            {/* Login Link */}

            <p className="text-center text-gray-400 mt-8">
              Already have an account?
              <button className="text-orange-500 ml-2">Login</button>
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Register;
