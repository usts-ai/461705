import React from 'react';
import { motion } from 'framer-motion';
import { FaCheck } from 'react-icons/fa';

interface PricingCardProps {
  id: string;
  name: string;
  price: string;
  period: string;
  features: string[];
  popular?: boolean;
}

const PricingCard: React.FC<PricingCardProps> = ({ id, name, price, period, features, popular }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -10, boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)' }}
      className={`relative rounded-2xl overflow-hidden ${
        popular
          ? 'border-2 border-[#007BFF] bg-white'
          : 'border border-gray-200 bg-white'
      }`}
    >
      {popular && (
        <div className="absolute top-0 right-0 bg-[#007BFF] text-white py-1 px-4 text-xs font-bold uppercase tracking-wider transform translate-x-2 translate-y-2 rotate-45">
          Populaire
        </div>
      )}

      <div className="p-6 md:p-8">
        <div className="text-center mb-8">
          <h3 className={`text-xl font-bold mb-1 ${popular ? 'text-[#007BFF]' : 'text-gray-800'}`}>
            {name}
          </h3>
          <div className="flex items-center justify-center">
            <span className="text-4xl font-extrabold text-gray-900">{price}</span>
            <span className="text-gray-500 ml-2">{period}</span>
          </div>
        </div>

        <div className="space-y-4 mb-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="flex items-start"
            >
              <div className={`flex-shrink-0 ${popular ? 'text-[#007BFF]' : 'text-green-500'}`}>
                <FaCheck />
              </div>
              <span className="ml-3 text-gray-600">{feature}</span>
            </motion.div>
          ))}
        </div>

        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className={`w-full py-3 px-6 rounded-lg font-medium transition-all ${
            popular
              ? 'bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white hover:shadow-lg'
              : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
          }`}
        >
          Sélectionner
        </motion.button>
      </div>
    </motion.div>
  );
};

export default PricingCard;
