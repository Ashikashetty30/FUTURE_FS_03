'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-100 to-white">
      
      {/* Hero Section */}
      <section className="relative h-screen flex flex-col items-center justify-center text-center px-4">
        <div className="absolute inset-0 z-0">
          <Image
            src="/hero-bg.jpg"
            alt="Sneaker Lifestyle"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-purple-800/60 via-black/50 to-black/70" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-white"
        >
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-4">
            Step Into Tomorrow
          </h1>
          <p className="text-lg md:text-xl max-w-xl mx-auto opacity-90 mb-6">
            Redefining comfort, style, and performance for the bold and unstoppable.
          </p>
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-pink-500 to-yellow-400 px-8 py-3 rounded-full font-bold text-black shadow-lg"
          >
            Explore Collection
          </motion.button>
        </motion.div>
      </section>

      {/* Featured Products */}
      <section className="py-16 px-4 max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
          Our Top Picks
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {[
            {
              id: "air-max-future",
              name: "Air Max Future",
              price: "₹14,995",
              image:
                "https://static.nike.com/a/images/c_limit,w_592,f_auto/t_product_v1/przhlilttuqiis7no3rr/W+AIR+MAX+270.png",
              description: "Next-gen cushioning for all-day energy.",
            },
            {
              id: "street-force",
              name: "Street Force 1",
              price: "₹8,195",
              image:
                "https://static.nike.com/a/images/c_limit,w_592,f_auto/t_product_v1/a42a5d53-2f99-4e78-a081-9d07a2d0774a/AIR+FORCE+1+%2707.png",
              description: "Minimalist design meets street legacy.",
            },
            {
              id: "retro-jump-high",
              name: "Retro Jump High",
              price: "₹16,995",
              image:
                "https://static.nike.com/a/images/c_limit,w_592,f_auto/t_product_v1/u_126ab356-44d8-4a06-89b4-fcdcc8df0245,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/a92219ed-b339-46d0-958c-531b76fced10/WMNS+AIR+JORDAN+1+RETRO+HI+OG.png",
              description: "A tribute to timeless court culture.",
            },
            {
              id: "urban-dunk",
              name: "Urban Dunk",
              price: "₹9,995",
              image:
                "https://static.nike.com/a/images/t_PDP_1280_v1/f_auto,q_auto:eco/4f37fca8-6bce-43e7-ad07-f57ae3c13142/dunk-low-mens-shoes-86f1ZW.png",
              description: "Clean lines for everyday wear.",
            },
            {
              id: "max-velocity",
              name: "Max Velocity",
              price: "₹12,295",
              image:
                "https://static.nike.com/a/images/c_limit,w_592,f_auto/t_product_v1/8e124331-e1cc-40cf-bc67-4112b91e2ce0/WMNS+AIR+MAX+90.png",
              description: "Performance reimagined for speed lovers.",
            },
            {
              id: "vintage-rise",
              name: "Vintage Rise 77",
              price: "₹7,995",
              image:
                "https://static.nike.com/a/images/c_limit,w_592,f_auto/t_product_v1/389b709e-5102-4e55-aa5d-07099b500831/BLAZER+MID+%2777+VNTG.png",
              description: "Retro vibe with a modern twist.",
            },
          ].map((shoe) => (
            <motion.div
              key={shoe.id}
              whileHover={{ scale: 1.03 }}
              className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200 hover:shadow-xl transition"
            >
              <div className="aspect-square relative">
                <Image
                  src={shoe.image}
                  alt={shoe.name}
                  fill
                  className="object-contain p-6 bg-gray-50"
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold mb-1">{shoe.name}</h3>
                <p className="text-gray-600 text-sm mb-3">{shoe.description}</p>
                <p className="text-lg font-semibold text-purple-700 mb-4">{shoe.price}</p>
                <Link
                  href={`/product/${shoe.id}`}
                  className="text-purple-600 font-semibold hover:underline"
                >
                  Learn More →
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
