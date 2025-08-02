import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-light text-gray-800 mb-8">
              Our Story
            </h2>
            <div className="space-y-6 text-gray-600 leading-relaxed">
              <p className="text-lg">
                Nestled in the heart of nature, our guest house opened its doors in 2018 with a simple vision: 
                to create a sanctuary where travelers could experience the perfect blend of comfort and tranquility.
              </p>
              <p>
                Founded by Maria and Thomas, a couple passionate about hospitality and sustainable living, 
                our guest house was born from their dream to share the beauty of this pristine location with 
                fellow nature enthusiasts and peace-seekers.
              </p>
              <p>
                Every corner of our property reflects their commitment to creating an authentic, warm experience. 
                From the carefully tended gardens to the thoughtfully designed interiors, we've created a space 
                that feels like a home away from home.
              </p>
              <p className="text-emerald-600 font-medium">
                "We believe that true hospitality comes from the heart, and every guest becomes part of our extended family."
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-xl">
              <img
                src="https://images.pexels.com/photos/1475938/pexels-photo-1475938.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop"
                alt="Guest house interior"
                className="w-full h-96 lg:h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
            </div>
            
            {/* Decorative element */}
            <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-emerald-100 rounded-full -z-10"></div>
            <div className="absolute -top-4 -right-4 w-16 h-16 bg-amber-100 rounded-full -z-10"></div>
          </motion.div>
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 pt-16 border-t border-gray-200"
        >
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-light text-emerald-600 mb-2">500+</div>
            <div className="text-gray-600">Happy Guests</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-light text-emerald-600 mb-2">6</div>
            <div className="text-gray-600">Years of Service</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-light text-emerald-600 mb-2">4.9</div>
            <div className="text-gray-600">Average Rating</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-light text-emerald-600 mb-2">100%</div>
            <div className="text-gray-600">Eco-Friendly</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;