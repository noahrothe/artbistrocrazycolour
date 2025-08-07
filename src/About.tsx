import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const About: React.FC = () => {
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
      <section className="h-screen bg-cover bg-center flex items-center justify-center relative" style={{ backgroundImage: 'url(/owners.jpg)' }}>
        <div className="absolute inset-0 bg-black bg-opacity-30"></div>
        <div className="relative z-10 text-center text-white px-8 max-w-4xl">
          <h1 className="text-6xl mb-4 font-bold">
            Our <span className="text-accent-orange">Story</span>
          </h1>
          <p className="text-4xl mb-8 opacity-90">
            A journey of passion, creativity, and community
          </p>
        </div>
      </section>

      {/* About Content Section */}
      <section className="py-20 px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl mb-6 text-gray-800 font-Ovo">
              From Our <span className="text-accent-green">Hearts</span> to Yours
            </h2>
            <div className="divider-accent-green"></div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h3 className="text-3xl font-bold mb-6 text-gray-800">The Beginning</h3>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                The Art Bistro was born from a simple dream: to create a space where art, food, and community could come together. 
                What started as a small coffee shop has grown into a beloved gathering place for artists, writers, and food lovers alike.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Our founders, both artists themselves, wanted to build more than just a restaurant. They envisioned a creative hub 
                where inspiration flows as freely as our coffee, and where every visit feels like coming home.
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-gray-50 rounded-lg p-8">
                <h4 className="text-2xl font-bold mb-4 text-accent-blue">Our Mission</h4>
                <p className="text-gray-600 leading-relaxed">
                  To nourish both body and soul through exceptional food, inspiring art, and genuine human connection. 
                  We believe that great coffee and great art have the power to bring people together and spark creativity.
                </p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="card card-accent-purple p-6 text-center">
              <h3 className="text-2xl font-bold mb-4 text-accent-purple">Artistic Vision</h3>
              <p className="text-gray-600">
                Every detail of our space is thoughtfully curated to inspire creativity and foster meaningful connections.
              </p>
            </div>
            
            <div className="card card-accent-blue p-6 text-center">
              <h3 className="text-2xl font-bold mb-4 text-accent-blue">Quality First</h3>
              <p className="text-gray-600">
                We source the finest ingredients and craft each item with care, ensuring every bite and sip is memorable.
              </p>
            </div>
            
            <div className="card card-accent-green p-6 text-center">
              <h3 className="text-2xl font-bold mb-4 text-accent-green">Community</h3>
              <p className="text-gray-600">
                We're more than a restaurant—we're a gathering place where friendships are formed and ideas are shared.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl mb-6 text-gray-800 font-Ovo">
              Our <span className="text-accent-pink">Values</span>
            </h2>
            <div className="divider-accent-pink"></div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-3xl font-bold mb-6 text-gray-800">Sustainability</h3>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                We're committed to sustainable practices, from sourcing local ingredients to using eco-friendly packaging. 
                Our goal is to serve delicious food while caring for our planet and supporting our local community.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Every decision we make considers the environmental impact, ensuring that future generations can enjoy 
                the same quality ingredients and beautiful spaces that we cherish today.
              </p>
            </div>
            
            <div>
              <h3 className="text-3xl font-bold mb-6 text-gray-800">Creativity</h3>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                Creativity is at the heart of everything we do. From our seasonal menu changes to our rotating art exhibitions, 
                we constantly seek new ways to inspire and delight our guests.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                We believe that creativity thrives in environments that encourage experimentation, collaboration, and 
                the sharing of ideas. That's why we've created a space where artists and creators feel at home.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-8 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl mb-6 text-gray-800 font-Ovo">
            Join Our <span className="text-accent-blue">Community</span>
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Whether you're an artist looking for inspiration, a food lover seeking new flavors, 
            or simply someone who appreciates good company, we'd love to welcome you to The Art Bistro.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/menu" className="btn btn-accent-purple px-8 py-4 text-lg">
              Explore Our Menu
            </Link>
            <Link to="/contact" className="btn btn-accent-blue px-8 py-4 text-lg">
              Visit Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About; 