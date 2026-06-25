import { motion } from "framer-motion";
import { FaGoogle, FaFacebookF } from "react-icons/fa";
function Login() {
  return (
    <section className="min-h-screen bg-black overflow-hidden">
      <div className="grid lg:grid-cols-2 min-h-screen">
        {/* LEFT SIDE */}

        <div className="relative hidden lg:flex items-center justify-center p-10">
          {/* Orange Glow */}

          <div className="absolute w-96 h-96 bg-orange-500/30 blur-[140px] rounded-full"></div>

          <motion.img
            initial={{ y: -50 }}
            animate={{ y: 20 }}
            transition={{
              repeat: Infinity,
              repeatType: "reverse",
              duration: 3,
            }}
            src="/Images/2.jpg"
            alt=""
            className="relative z-10 w-[300px] rounded-xl h-auto object-contain"
          />

          <motion.img
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.2 }}
            src="/Images/1.jpg"
            alt=""
            className="relative z-10 w-[150px] h-auto rounded-xl object-contain"
          />

          {/* Floating Card */}

          <motion.div
            initial={{ y: -150 }}
            animate={{ y: 20 }}
            transition={{
              repeat: Infinity,
              repeatType: "reverse",
              duration: 4,
            }}
            className="absolute top-32 left-20 bg-white p-5 rounded-3xl shadow-xl"
          >
            ⭐ 4.9 Rating
          </motion.div>

          <motion.div
            initial={{ y: 150 }}
            animate={{ y: -20 }}
            transition={{
              repeat: Infinity,
              repeatType: "reverse",
              duration: 5,
            }}
            className="absolute bottom-32 right-20 bg-orange-500 text-white p-5 rounded-3xl shadow-xl"
          >
            50K+ Customers
          </motion.div>
        </div>

        {/* RIGHT SIDE */}

        <div className="flex items-center justify-center p-6">
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/10 rounded-[40px] p-10"
          >
            <h2 className="text-5xl mt-4 font-bold text-white">Welcome Back</h2>

            <p className="text-gray-400 mt-4">
              Login to continue your premium food experience.
            </p>

            {/* Email */}

            <input
              type="email"
              placeholder="Email Address"
              className="w-full mt-10 px-5 py-4 rounded-2xl bg-white/10 text-white outline-none border border-white/10"
            />

            {/* Password */}

            <input
              type="password"
              placeholder="Password"
              className="w-full mt-5 px-5 py-4 rounded-2xl bg-white/10 text-white outline-none border border-white/10"
            />

            {/* Remember */}

            <div className="flex justify-between mt-5 text-gray-400 text-sm">
              <label className="flex items-center gap-2">
                <input type="checkbox" />
                Remember Me
              </label>

              <button>Forgot Password?</button>
            </div>

            {/* Login Button */}

            <button className="w-full mt-8 py-4 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-semibold transition">
              Login
            </button>

            {/* Divider */}

            <div className="flex items-center gap-4 my-8">
              <div className="h-px flex-1 bg-white/10"></div>

              <span className="text-gray-400">OR</span>

              <div className="h-px flex-1 bg-white/10"></div>
            </div>

            {/* Social */}

            <div className="grid grid-cols-2 gap-4">
              <button className="py-4 rounded-2xl bg-white text-black flex items-center justify-center gap-2">
                <FaGoogle />
                Google
              </button>

              <button className="py-4 rounded-2xl bg-[#1877F2] text-white flex items-center justify-center gap-2">
                <FaFacebookF />
                Facebook
              </button>
            </div>

            {/* Register */}

            <p className="text-center text-gray-400 mt-8">
              Don't have an account?
              <button className="text-orange-500 ml-2">Sign Up</button>
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Login;
