import React from 'react';
import { motion } from 'framer-motion';
import { FaQuoteLeft } from 'react-icons/fa';

interface TestimonialCardProps {
  name: string;
  role: string;
  content: string;
  image: string;
  index?: number;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({ name, role, content, image, index = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-white rounded-xl shadow-md p-6 relative overflow-hidden"
    >
      <div className="absolute top-4 left-4 text-blue-100">
        <FaQuoteLeft size={30} />
      </div>
      
      <div className="flex flex-col md:flex-row items-center md:items-start gap-4 mb-4 relative z-10">
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="w-16 h-16 rounded-full overflow-hidden border-2 border-[#007BFF] flex-shrink-0"
        >
          <img 
            src={image} 
            alt={name} 
            className="w-full h-full object-cover"
          />
        </motion.div>
        
        <div>
          <h4 className="text-lg font-semibold text-gray-800">{name}</h4>
          <p className="text-sm text-[#007BFF]">{role}</p>
        </div>
      </div>
      
      <p className="text-gray-600 italic relative z-10">"{content}"</p>
      
      {/* Cercle décoratif */}
      <div className="absolute -bottom-10 -right-10 w-40 h-40 rounded-full bg-blue-50 z-0"></div>
    </motion.div>
  );
};

export default TestimonialCard;
