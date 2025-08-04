import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaEnvelope, FaPhone, FaMapMarkerAlt, FaArrowRight } from 'react-icons/fa';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  
  const socialIcons = [
    { icon: <FaFacebookF />, href: "#", color: "bg-blue-600" },
    { icon: <FaTwitter />, href: "#", color: "bg-sky-500" },
    { icon: <FaInstagram />, href: "#", color: "bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500" },
    { icon: <FaLinkedinIn />, href: "#", color: "bg-blue-700" },
  ];

  const footerLinks = [
    {
      title: "Prestataires",
      links: [
        { name: "Organisateurs", href: "#" },
        { name: "Traiteurs", href: "#" },
        { name: "Photographes", href: "#" },
        { name: "DJ & Animation", href: "#" },
        { name: "Lieux de réception", href: "#" },
      ]
    },
    {
      title: "À propos",
      links: [
        { name: "Notre mission", href: "#" },
        { name: "Tarifs", href: "#" },
        { name: "Témoignages", href: "#" },
        { name: "FAQ", href: "#" },
        { name: "Blog", href: "#" },
      ]
    },
    {
      title: "Légal",
      links: [
        { name: "Conditions générales", href: "#" },
        { name: "Politique de confidentialité", href: "#" },
        { name: "Mentions légales", href: "#" },
        { name: "Cookies", href: "#" },
      ]
    }
  ];

  return (
    <footer className="bg-gradient-to-r from-[#051937] to-[#004d7a] text-white pt-12 pb-6">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Première colonne - Logo et description */}
          <div className="flex flex-col space-y-4">
            <Link to="/" className="flex items-center">
              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                <span className="text-2xl font-bold text-white">Event</span>
                <span className="text-2xl font-bold text-[#40E0D0]">Connect</span>
              </motion.div>
            </Link>
            <p className="text-gray-300 mt-2 mb-4">
              Votre annuaire en ligne des meilleurs prestataires pour tous types d'événements. Simplifiez l'organisation de vos projets événementiels.
            </p>
            <div className="flex space-x-3 mt-2">
              {socialIcons.map((item, index) => (
                <motion.a
                  key={index}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  className={`${item.color} w-10 h-10 rounded-full flex items-center justify-center text-white hover:shadow-lg transition-all`}
                >
                  {item.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Colonnes des liens */}
          {footerLinks.map((column, idx) => (
            <div key={idx} className="flex flex-col space-y-4">
              <h3 className="text-lg font-semibold text-white">{column.title}</h3>
              <ul className="space-y-2">
                {column.links.map((link, index) => (
                  <li key={index}>
                    <motion.div
                      whileHover={{ x: 5 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Link 
                        to={link.href} 
                        className="text-gray-300 hover:text-[#40E0D0] flex items-center transition-colors"
                      >
                        <span className="mr-1">›</span> {link.name}
                      </Link>
                    </motion.div>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Newsletter */}
          <div className="flex flex-col space-y-4">
            <h3 className="text-lg font-semibold text-white">Newsletter</h3>
            <p className="text-gray-300">
              Recevez nos actualités et offres spéciales
            </p>
            <form className="mt-2">
              <div className="flex">
                <input
                  type="email"
                  placeholder="Votre email"
                  className="px-4 py-2 w-full rounded-l-md focus:outline-none text-gray-900"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-[#007BFF] hover:bg-[#0056b3] px-4 py-2 rounded-r-md text-white flex items-center justify-center"
                  type="button"
                >
                  <FaArrowRight />
                </motion.button>
              </div>
            </form>
            <div className="mt-4">
              <div className="flex items-center space-x-3 mb-2">
                <FaPhone className="text-[#40E0D0]" />
                <span className="text-gray-300">+33 1 23 45 67 89</span>
              </div>
              <div className="flex items-center space-x-3 mb-2">
                <FaEnvelope className="text-[#40E0D0]" />
                <span className="text-gray-300">contact@eventconnect.fr</span>
              </div>
              <div className="flex items-start space-x-3">
                <FaMapMarkerAlt className="text-[#40E0D0] mt-1" />
                <span className="text-gray-300">123 Avenue des Événements<br />75001 Paris, France</span>
              </div>
            </div>
          </div>
        </div>

        {/* Séparateur */}
        <div className="border-t border-gray-700 my-6"></div>

        {/* Copyright et liens légaux */}
        <div className="flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm">
          <p>© {currentYear} EventConnect. Tous droits réservés.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <motion.div
              whileHover={{ y: -2 }}
              transition={{ duration: 0.2 }}
            >
              <Link to="#" className="hover:text-[#40E0D0] transition-colors">Conditions générales</Link>
            </motion.div>
            <motion.div
              whileHover={{ y: -2 }}
              transition={{ duration: 0.2 }}
            >
              <Link to="#" className="hover:text-[#40E0D0] transition-colors">Politique de confidentialité</Link>
            </motion.div>
            <motion.div
              whileHover={{ y: -2 }}
              transition={{ duration: 0.2 }}
            >
              <Link to="#" className="hover:text-[#40E0D0] transition-colors">Cookies</Link>
            </motion.div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
