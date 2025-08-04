import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaBars, FaTimes, FaUserCircle, FaSearch, FaAngleDown } from 'react-icons/fa';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [scrolled]);

  const toggleDropdown = (id: string) => {
    if (dropdownOpen === id) {
      setDropdownOpen(null);
    } else {
      setDropdownOpen(id);
    }
  };

  const closeDropdown = () => setDropdownOpen(null);

  const headerVariants = {
    initial: { backgroundColor: 'rgba(255, 255, 255, 0)', boxShadow: 'none' },
    scrolled: { 
      backgroundColor: 'rgba(255, 255, 255, 0.9)', 
      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
      backdropFilter: 'blur(10px)'
    }
  };

  return (
    <motion.header
      className="fixed top-0 left-0 w-full z-50 px-4 md:px-6 lg:px-8 py-3 transition-all duration-300"
      initial="initial"
      animate={scrolled ? "scrolled" : "initial"}
      variants={headerVariants}
    >
      <div className="container mx-auto">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              <span className="text-2xl font-bold bg-gradient-to-r from-[#007BFF] to-[#40E0D0] bg-clip-text text-transparent">
                Event
              </span>
              <span className="text-2xl font-bold text-[#1C1C1C]">Connect</span>
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {['Accueil', 'Prestataires', 'Fonctionnalités', 'Tarifs'].map((item) => (
              <motion.div
                key={item}
                className="relative"
                whileHover={{ y: -2 }}
                onMouseEnter={() => item === 'Prestataires' && toggleDropdown('prestataires')}
                onMouseLeave={() => item === 'Prestataires' && closeDropdown()}
              >
                <Link 
                  to={item === 'Accueil' ? '/' : `/${item.toLowerCase()}`}
                  className="font-medium text-[#1C1C1C] hover:text-[#007BFF] transition-colors flex items-center"
                >
                  {item}
                  {item === 'Prestataires' && <FaAngleDown className="ml-1" />}
                </Link>

                {/* Dropdown for Prestataires */}
                {item === 'Prestataires' && (
                  <AnimatePresence>
                    {dropdownOpen === 'prestataires' && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-lg overflow-hidden"
                      >
                        <div className="py-2">
                          {['Organisateurs', 'Traiteurs', 'Animation', 'Décoration', 'Photographie'].map((category) => (
                            <Link
                              key={category}
                              to={`/prestataires?categorie=${category.toLowerCase()}`}
                              className="block px-4 py-2 text-[#1C1C1C] hover:bg-[#007BFF] hover:text-white transition-colors"
                            >
                              {category}
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </motion.div>
            ))}
          </nav>

          {/* Right Menu (Desktop) */}
          <div className="hidden lg:flex items-center space-x-4">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="relative"
            >
              <button className="flex items-center justify-center p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors">
                <FaSearch className="text-[#1C1C1C]" />
              </button>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              <Link
                to="/connexion"
                className="flex items-center space-x-2 px-4 py-2 rounded-lg border border-[#007BFF] text-[#007BFF] hover:bg-[#007BFF] hover:text-white transition-colors"
              >
                <FaUserCircle />
                <span>Connexion</span>
              </Link>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              <Link
                to="/inscription"
                className="px-4 py-2 rounded-lg bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white hover:shadow-lg transition-shadow"
              >
                Devenir prestataire
              </Link>
            </motion.div>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden flex items-center justify-center p-2 rounded-md focus:outline-none"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <FaTimes className="text-[#1C1C1C] text-2xl" />
            ) : (
              <FaBars className="text-[#1C1C1C] text-2xl" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden mt-4"
          >
            <div className="bg-white rounded-xl shadow-lg p-4 flex flex-col space-y-4">
              {['Accueil', 'Prestataires', 'Fonctionnalités', 'Tarifs'].map((item) => (
                <div key={item}>
                  <div 
                    className="flex justify-between items-center py-2"
                    onClick={() => item === 'Prestataires' && toggleDropdown('mobile-prestataires')}
                  >
                    <Link 
                      to={item === 'Accueil' ? '/' : `/${item.toLowerCase()}`}
                      className="font-medium text-[#1C1C1C] hover:text-[#007BFF] transition-colors"
                    >
                      {item}
                    </Link>
                    {item === 'Prestataires' && (
                      <FaAngleDown className={`transition-transform ${dropdownOpen === 'mobile-prestataires' ? 'rotate-180' : ''}`} />
                    )}
                  </div>
                  
                  {/* Mobile dropdown */}
                  {item === 'Prestataires' && dropdownOpen === 'mobile-prestataires' && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="ml-4 flex flex-col space-y-2 mt-2"
                    >
                      {['Organisateurs', 'Traiteurs', 'Animation', 'Décoration', 'Photographie'].map((category) => (
                        <Link
                          key={category}
                          to={`/prestataires?categorie=${category.toLowerCase()}`}
                          className="text-[#1C1C1C] hover:text-[#007BFF] py-1"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {category}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </div>
              ))}

              <div className="pt-4 border-t border-gray-200 space-y-3">
                <Link
                  to="/connexion"
                  className="flex items-center justify-center space-x-2 px-4 py-2 rounded-lg border border-[#007BFF] text-[#007BFF] hover:bg-[#007BFF] hover:text-white transition-colors w-full"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <FaUserCircle />
                  <span>Connexion</span>
                </Link>

                <Link
                  to="/inscription"
                  className="flex items-center justify-center px-4 py-2 rounded-lg bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white w-full"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Devenir prestataire
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
