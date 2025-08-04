import React from 'react';
import { motion } from 'framer-motion';
import { FaStar } from 'react-icons/fa';

interface PrestataireBadgeProps {
  premium?: boolean;
  featured?: boolean;
  rating?: number;
}

const PrestataireBadge: React.FC<PrestataireBadgeProps> = ({
  premium = false,
  featured = false,
  rating
}) => {
  return (
    <div className="flex flex-wrap gap-2">
      {premium && (
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-gradient-to-r from-amber-500 to-yellow-400 text-white text-xs font-semibold px-2 py-1 rounded-md flex items-center"
        >
          <FaStar className="mr-1" />
          Premium
        </motion.div>
      )}
      
      {featured && (
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-gradient-to-r from-purple-600 to-indigo-500 text-white text-xs font-semibold px-2 py-1 rounded-md"
        >
          En Vedette
        </motion.div>
      )}
      
      {rating && (
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-gradient-to-r from-blue-500 to-cyan-400 text-white text-xs font-semibold px-2 py-1 rounded-md flex items-center"
        >
          <FaStar className="mr-1" />
          {rating.toFixed(1)}
        </motion.div>
      )}
    </div>
  );
};

export default PrestataireBadge;
