import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Announcement Bar */}
      <div className="bg-gradient-amber text-white py-3 px-4 text-center border-b-2 border-accent-orange">
        <p className="text-lg font-bold">
          🎉 Grand Opening Special! Call us at <span className="text-accent-orange">(555) 123-4567</span> for reservations
        </p>
      </div>

      {/* Navigation Bar */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-lg' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex-shrink-0">
              <Link to="/" className={`text-2xl font-bold font-Ovo ${isScrolled ? 'text-accent-purple' : 'text-white'}`}>
                The Art Bistro
              </Link>
            </div>
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                <Link to="/" className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${isScrolled ? 'text-gray-700 hover:text-accent-purple' : 'text-white hover:text-accent-orange'}`}>
                  Home
                </Link>
                <Link to="/menu" className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${isScrolled ? 'text-gray-700 hover:text-accent-purple' : 'text-white hover:text-accent-orange'}`}>
                  Menu
                </Link>
                <Link to="/about" className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${isScrolled ? 'text-gray-700 hover:text-accent-purple' : 'text-white hover:text-accent-orange'}`}>
                  About
                </Link>
                <Link to="/contact" className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${isScrolled ? 'text-gray-700 hover:text-accent-purple' : 'text-white hover:text-accent-orange'}`}>
                  Contact
                </Link>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="h-screen bg-cover bg-center flex items-center justify-center relative" style={{ backgroundImage: 'url(/coffee-hero.jpg)' }}>
        <div className="absolute inset-0 bg-black bg-opacity-30"></div>
        <div className="relative z-10 text-center text-white px-8 max-w-4xl">
          <h1 className="text-6xl mb-4 font-bold">
            Welcome to <span className="text-accent-orange">The Art Bistro</span>
          </h1>
          <p className="text-4xl mb-8 opacity-90">
            Where creativity meets comfort in the heart of San Francisco
          </p>
          <Link to="/menu" className="btn btn-accent-purple px-8 py-4 text-lg">
            Explore Our Menu
          </Link>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl mb-6 text-gray-800 font-Ovo">
              A <span className="text-accent-green">Creative</span> Culinary Experience
            </h2>
            <div className="divider-accent-green"></div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="card card-accent-purple p-6">
              <h3 className="text-2xl font-bold mb-4 text-accent-purple">Artistic Atmosphere</h3>
              <p className="text-gray-600">Immerse yourself in our carefully curated space where every detail tells a story of creativity and passion.</p>
            </div>
            
            <div className="card card-accent-blue p-6">
              <h3 className="text-2xl font-bold mb-4 text-accent-blue">Fresh Ingredients</h3>
              <p className="text-gray-600">We source the finest local ingredients to create dishes that are both beautiful and delicious.</p>
            </div>
            
            <div className="card card-accent-green p-6">
              <h3 className="text-2xl font-bold mb-4 text-accent-green">Community Hub</h3>
              <p className="text-gray-600">More than just a restaurant, we're a gathering place for artists, creators, and food lovers.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="py-20 px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl mb-6 text-gray-800 font-Ovo">
              Join Our <span className="text-accent-blue">Community</span>
            </h2>
            <div className="divider-accent-blue"></div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-6 text-gray-800">Open Daily</h3>
              <p className="text-xl text-gray-600 mb-8">
                Monday - Friday: 7:00 AM - 10:00 PM<br/>
                Saturday - Sunday: 8:00 AM - 11:00 PM
              </p>
              <Link to="/contact" className="btn btn-accent-blue px-6 py-3">
                Get Directions
              </Link>
            </div>
            
            <div className="text-center">
              <div className="bg-white rounded-lg p-8 shadow-lg">
                <h4 className="text-2xl font-bold mb-4 text-accent-pink">Special Events</h4>
                <p className="text-gray-600 mb-6">
                  Host your next gathering in our beautiful space. Perfect for intimate dinners, art shows, and creative workshops.
                </p>
                <Link to="/contact" className="btn btn-accent-pink px-6 py-3">
                  Book Event
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home; 