import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Image, Download, Settings, Instagram, Github } from "lucide-react";

const Home: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-gray-50 to-gray-100 text-gray-900">
      {/* Hero Section */}
      <header className="flex flex-col items-center justify-center flex-1 text-center px-6 py-20">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl md:text-6xl font-extrabold mb-6 tracking-tight"
        >
          Favicon Generator
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-lg md:text-xl text-gray-600 max-w-2xl mb-10"
        >
          Create clean and professional favicons for your website in seconds.
          Upload, customize, and download in multiple formats effortlessly.
        </motion.p>
        <Link to="/generator">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="px-8 py-4 bg-black text-white text-lg font-semibold rounded-xl shadow-lg hover:bg-gray-800 transition-all"
          >
            Start Designing
          </motion.button>
        </Link>
      </header>

      {/* Features Section */}
      <section className="py-16 px-6 bg-white">
        <h2 className="text-3xl font-bold text-center mb-12">Why use our Generator?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-5xl mx-auto">
          {[
            {
              icon: <Image className="w-8 h-8" />,
              title: "Customizable",
              desc: "Upload your own logo or choose from presets to create a unique favicon.",
            },
            {
              icon: <Settings className="w-8 h-8" />,
              title: "Multiple Formats",
              desc: "Download in ICO, PNG, SVG, and more — optimized for all browsers.",
            },
            {
              icon: <Download className="w-8 h-8" />,
              title: "One-Click Export",
              desc: "Instantly generate and download your favicon in multiple sizes.",
            },
          ].map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              viewport={{ once: true }}
              className="p-6 rounded-2xl bg-gray-50 shadow hover:shadow-md transition-all text-center"
            >
              <div className="flex justify-center mb-4 text-black">{feature.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 px-6">
        <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
        <div className="grid md:grid-cols-3 gap-10 max-w-5xl mx-auto text-center">
          {[
            {
              step: "1",
              title: "Upload",
              desc: "Choose your logo, text, or symbol to start.",
            },
            {
              step: "2",
              title: "Customize",
              desc: "Pick colors, sizes, and formats to match your brand.",
            },
            {
              step: "3",
              title: "Download",
              desc: "Export instantly in all popular favicon formats.",
            },
          ].map((item, idx) => (
            <div key={idx} className="p-6 bg-white rounded-xl shadow hover:shadow-md transition">
              <div className="text-2xl font-bold text-black mb-2">{item.step}</div>
              <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
              <p className="text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Example Preview */}
      <section className="py-16 px-6 bg-gray-50">
        <h2 className="text-3xl font-bold text-center mb-12">Preview Favicons</h2>
        <div className="flex flex-wrap justify-center gap-8">
          {["🔥", "⚡", "🌐", "🎨", "🚀"].map((icon, idx) => (
            <div
              key={idx}
              className="w-20 h-20 flex items-center justify-center text-3xl bg-white rounded-xl shadow"
            >
              {icon}
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-6 border-t text-center text-gray-600 text-sm flex items-center justify-center">
        
          <div className="flex gap-2 items-center">
            <p>Follow the creator</p>
            <Link className="px-2" to="https://github.com/rehanulHaque/" target="_blank"><Github/> </Link>
          <Link className="px-2" to="https://instagram.com/rehan_._cr/" target="_blank"><Instagram/> </Link>
          </div>
      </footer>
    </div>
  );
};

export default Home;
