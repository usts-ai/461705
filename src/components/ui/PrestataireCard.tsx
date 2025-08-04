import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaArrowRight } from 'react-icons/fa';
import PrestataireBadge from './PrestataireBadge';
import { Prestataire } from '../../data/prestataires';

interface PrestataireCardProps {
  prestataire: Prestataire;
}

const PrestataireCard: React.FC<PrestataireCardProps> = ({ prestataire }) => {
  const {
    id,
    nom,
    categorie,
    description,
    rating,
    premium,
    featured,
    image,
    location,
    contact,
    services
  } = prestataire;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 h-full flex flex-col"
    >
      <div className="relative">
        <img 
          src={image} 
          alt={nom} 
          className="w-full h-48 object-cover"
        />
        <div className="absolute top-2 right-2">
          <PrestataireBadge premium={premium} featured={featured} rating={rating} />
        </div>
      </div>
      
      <div className="p-5 flex flex-col flex-grow">
        <div className="mb-3">
          <h3 className="text-xl font-semibold text-gray-800 mb-1">{nom}</h3>
          <div className="text-sm text-gray-500 mb-2 flex items-center">
            <FaMapMarkerAlt className="mr-1 text-[#007BFF]" />
            {location}
          </div>
          <span className="inline-block bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full mb-3">
            {categorie}
          </span>
        </div>
        
        <p className="text-gray-600 text-sm mb-4 flex-grow line-clamp-2">
          {description}
        </p>
        
        <div className="border-t border-gray-100 pt-3 mt-auto">
          <div className="flex flex-wrap gap-1 mb-3">
            {services.slice(0, 3).map((service, index) => (
              <span
                key={index}
                className="bg-gray-100 text-gray-800 text-xs px-2 py-1 rounded"
              >
                {service}
              </span>
            ))}
          </div>
          
          <div className="flex justify-between items-center mt-3">
            <Link
              to={`/prestataires/${id}`}
              className="text-[#007BFF] font-medium text-sm hover:text-[#0056b3] transition-colors flex items-center"
            >
              En savoir plus
              <motion.span
                initial={{ x: 0 }}
                whileHover={{ x: 5 }}
                transition={{ duration: 0.2 }}
              >
                <FaArrowRight className="ml-1" />
              </motion.span>
            </Link>
            
            <div className="flex space-x-2">
              <motion.a
                href={`tel:${contact.telephone}`}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="w-8 h-8 flex items-center justify-center rounded-full bg-blue-50 text-[#007BFF]"
              >
                <FaPhoneAlt size={12} />
              </motion.a>
              <motion.a
                href={`mailto:${contact.email}`}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="w-8 h-8 flex items-center justify-center rounded-full bg-blue-50 text-[#007BFF]"
              >
                <FaEnvelope size={12} />
              </motion.a>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default PrestataireCard;
