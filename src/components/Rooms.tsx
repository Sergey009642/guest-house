import React from 'react';
import { motion } from 'framer-motion';
import { Wifi, Bed, Users, Coffee } from 'lucide-react';

const rooms = [
  {
    id: 1,
    name: "Cozy Garden Room",
    image: "https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
    beds: 2,
    guests: 2,
    price: 85,
    amenities: ["WiFi", "Garden View", "Private Bath", "Coffee Maker"],
    description: "A charming room overlooking our beautiful garden with morning sunlight."
  },
  {
    id: 2,
    name: "Mountain View Suite",
    image: "https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
    beds: 1,
    guests: 4,
    price: 120,
    amenities: ["WiFi", "Mountain View", "Kitchenette", "Balcony"],
    description: "Spacious suite with breathtaking mountain views and modern amenities."
  },
  {
    id: 3,
    name: "Rustic Family Room",
    image: "https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
    beds: 3,
    guests: 6,
    price: 150,
    amenities: ["WiFi", "Family Space", "Fireplace", "Kitchen Access"],
    description: "Perfect for families, featuring rustic charm and plenty of space."
  },
  {
    id: 4,
    name: "Peaceful Retreat",
    image: "https://images.pexels.com/photos/1454804/pexels-photo-1454804.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
    beds: 1,
    guests: 2,
    price: 95,
    amenities: ["WiFi", "Forest View", "Reading Nook", "Tea Station"],
    description: "A quiet sanctuary perfect for couples seeking tranquility."
  }
];

const Rooms = () => {
  return (
    <section id="rooms" className="py-20 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-light text-gray-800 mb-6">
            Our Accommodations
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Choose from our carefully curated rooms, each designed to provide comfort and serenity
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-8">
          {rooms.map((room, index) => (
            <motion.div
              key={room.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden group hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
            >
              <div className="relative overflow-hidden">
                <img
                  src={room.image}
                  alt={room.name}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 right-4 bg-white bg-opacity-90 px-3 py-1 rounded-full">
                  <span className="text-emerald-600 font-semibold">${room.price}/night</span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{room.name}</h3>
                <p className="text-gray-600 mb-4 text-sm leading-relaxed">{room.description}</p>

                <div className="flex items-center gap-4 mb-4 text-sm text-gray-500">
                  <div className="flex items-center gap-1">
                    <Bed size={16} />
                    <span>{room.beds} beds</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users size={16} />
                    <span>{room.guests} guests</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                  {room.amenities.slice(0, 3).map((amenity, i) => (
                    <span key={i} className="bg-emerald-50 text-emerald-700 px-2 py-1 rounded-lg text-xs">
                      {amenity}
                    </span>
                  ))}
                  {room.amenities.length > 3 && (
                    <span className="text-gray-400 text-xs">+{room.amenities.length - 3} more</span>
                  )}
                </div>

                <button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-xl font-medium transition-colors duration-300">
                  Book Now
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Rooms;