import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Menu: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = {
    coffee: [
      { name: "Espresso", prices: { small: "$3.50", medium: "$4.00", large: "$4.50" } },
      { name: "Americano", prices: { small: "$4.00", medium: "$4.50", large: "$5.00" } },
      { name: "Cappuccino", prices: { small: "$4.50", medium: "$5.00", large: "$5.50" } },
      { name: "Latte", prices: { small: "$4.50", medium: "$5.00", large: "$5.50" } },
      { name: "Mocha", prices: { small: "$5.00", medium: "$5.50", large: "$6.00" } },
      { name: "Macchiato", prices: { small: "$4.00", medium: "$4.50", large: "$5.00" } }
    ],
    uncoffees: [
      { name: "Hot Chocolate", prices: { small: "$4.50", medium: "$5.00", large: "$5.50" } },
      { name: "Chai Latte", prices: { small: "$4.50", medium: "$5.00", large: "$5.50" } },
      { name: "Matcha Latte", prices: { small: "$5.00", medium: "$5.50", large: "$6.00" } },
      { name: "Golden Milk", prices: { small: "$5.00", medium: "$5.50", large: "$6.00" } }
    ],
    frappes: [
      { name: "Coffee Frappe", prices: { small: "$5.50", medium: "$6.00", large: "$6.50" } },
      { name: "Mocha Frappe", prices: { small: "$6.00", medium: "$6.50", large: "$7.00" } },
      { name: "Vanilla Frappe", prices: { small: "$5.50", medium: "$6.00", large: "$6.50" } },
      { name: "Strawberry Frappe", prices: { small: "$6.00", medium: "$6.50", large: "$7.00" } }
    ],
    extras: [
      { name: "Extra Shot", prices: { small: "$1.00" } },
      { name: "Flavored Syrup", prices: { small: "$0.50" } },
      { name: "Alternative Milk", prices: { small: "$0.75" } },
      { name: "Whipped Cream", prices: { small: "$0.50" } }
    ],
    teas: [
      { name: "Earl Grey", prices: { small: "$3.50", medium: "$4.00" } },
      { name: "Chamomile", prices: { small: "$3.50", medium: "$4.00" } },
      { name: "Green Tea", prices: { small: "$3.50", medium: "$4.00" } },
      { name: "Peppermint", prices: { small: "$3.50", medium: "$4.00" } },
      { name: "Rooibos", prices: { small: "$3.50", medium: "$4.00" } }
    ],
    bagels: [
      { name: "Plain Bagel", prices: { small: "$2.50" } },
      { name: "Everything Bagel", prices: { small: "$3.00" } },
      { name: "Blueberry Bagel", prices: { small: "$3.00" } },
      { name: "Cinnamon Raisin", prices: { small: "$3.00" } },
      { name: "Jalapeño Cheddar", prices: { small: "$3.50" } }
    ],
    croissants: [
      { name: "Butter Croissant", prices: { small: "$3.50" } },
      { name: "Chocolate Croissant", prices: { small: "$4.00" } },
      { name: "Almond Croissant", prices: { small: "$4.50" } },
      { name: "Ham & Cheese", prices: { small: "$4.50" } }
    ],
    addons: [
      { name: "Cream Cheese", prices: { small: "$1.00" } },
      { name: "Butter", prices: { small: "$0.50" } },
      { name: "Jam", prices: { small: "$0.75" } },
      { name: "Honey", prices: { small: "$0.50" } }
    ]
  };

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

      {/* Menu Content */}
      <div className="pt-20 pb-16 px-8">
        <div className="max-w-4xl mx-auto">
          {/* Menu Header */}
          <div className="text-center mb-16">
            <h1 className="text-6xl mb-6 text-gray-800 font-Ovo">
              Our <span className="text-accent-purple">Menu</span>
            </h1>
            <div className="divider-accent-purple"></div>
            <p className="text-2xl text-gray-600 mt-8">
              Handcrafted with love and the finest ingredients
            </p>
          </div>

          {/* Espresso Bar */}
          <div className="mb-16">
            <h2 className="text-4xl mb-8 text-accent-purple font-bold text-center">Espresso Bar</h2>
            <div className="space-y-4">
              {menuItems.coffee.map((item, index) => (
                <div key={index} className="menu-item-container">
                  <span className="menu-item-name text-color-grey-13 text-xl font-bold font-Ovo">{item.name}</span>
                  <div className="menu-item-dots"></div>
                  <div className="menu-item-price text-lg font-bold font-Ovo text-accent-purple">
                    <span className="text-lg font-bold bg-accent-purple text-white px-2 py-1 rounded mr-1">S</span> {item.prices.small} <span className="mx-2">|</span> <span className="text-lg font-bold bg-accent-purple text-white px-2 py-1 rounded mr-1">M</span> {item.prices.medium}{item.prices.large && <><span className="mx-2">|</span> <span className="text-lg font-bold bg-accent-purple text-white px-2 py-1 rounded mr-1">L</span> {item.prices.large}</>}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* The Uncoffees */}
          <div className="mb-16">
            <h2 className="text-4xl mb-8 text-accent-blue font-bold text-center">The Uncoffees</h2>
            <div className="space-y-4">
              {menuItems.uncoffees.map((item, index) => (
                <div key={index} className="menu-item-container">
                  <span className="menu-item-name text-color-grey-13 text-xl font-bold font-Ovo">{item.name}</span>
                  <div className="menu-item-dots"></div>
                  <div className="menu-item-price text-lg font-bold font-Ovo text-accent-blue">
                    <span className="text-lg font-bold bg-accent-blue text-white px-2 py-1 rounded mr-1">S</span> {item.prices.small} <span className="mx-2">|</span> <span className="text-lg font-bold bg-accent-blue text-white px-2 py-1 rounded mr-1">M</span> {item.prices.medium}{item.prices.large && <><span className="mx-2">|</span> <span className="text-lg font-bold bg-accent-blue text-white px-2 py-1 rounded mr-1">L</span> {item.prices.large}</>}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Blended Frappes */}
          <div className="mb-16">
            <h2 className="text-4xl mb-8 text-accent-green font-bold text-center">Blended Frappes</h2>
            <div className="space-y-4">
              {menuItems.frappes.map((item, index) => (
                <div key={index} className="menu-item-container">
                  <span className="menu-item-name text-color-grey-13 text-xl font-bold font-Ovo">{item.name}</span>
                  <div className="menu-item-dots"></div>
                  <div className="menu-item-price text-lg font-bold font-Ovo text-accent-green">
                    <span className="text-lg font-bold bg-accent-green text-white px-2 py-1 rounded mr-1">S</span> {item.prices.small} <span className="mx-2">|</span> <span className="text-lg font-bold bg-accent-green text-white px-2 py-1 rounded mr-1">M</span> {item.prices.medium}{item.prices.large && <><span className="mx-2">|</span> <span className="text-lg font-bold bg-accent-green text-white px-2 py-1 rounded mr-1">L</span> {item.prices.large}</>}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Creative Extras */}
          <div className="mb-16">
            <h2 className="text-4xl mb-8 text-accent-pink font-bold text-center">Creative Extras</h2>
            <div className="space-y-4">
              {menuItems.extras.map((item, index) => (
                <div key={index} className="menu-item-container">
                  <span className="menu-item-name text-color-grey-13 text-xl font-bold font-Ovo">{item.name}</span>
                  <div className="menu-item-dots"></div>
                  <div className="menu-item-price text-lg font-bold font-Ovo text-accent-pink">
                    {item.prices.small}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Herb Teas */}
          <div className="mb-16">
            <h2 className="text-4xl mb-8 text-accent-orange font-bold text-center">Herb Teas</h2>
            <div className="space-y-4">
              {menuItems.teas.map((item, index) => (
                <div key={index} className="menu-item-container">
                  <span className="menu-item-name text-color-grey-13 text-xl font-bold font-Ovo">{item.name}</span>
                  <div className="menu-item-dots"></div>
                  <div className="menu-item-price text-lg font-bold font-Ovo text-accent-orange">
                    <span className="text-lg font-bold bg-accent-orange text-white px-2 py-1 rounded mr-1">S</span> {item.prices.small} <span className="mx-2">|</span> <span className="text-lg font-bold bg-accent-orange text-white px-2 py-1 rounded mr-1">M</span> {item.prices.medium}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bagels */}
          <div className="mb-16">
            <h2 className="text-4xl mb-8 text-accent-purple font-bold text-center">Bagels</h2>
            <div className="space-y-4">
              {menuItems.bagels.map((item, index) => (
                <div key={index} className="menu-item-container">
                  <span className="menu-item-name text-color-grey-13 text-xl font-bold font-Ovo">{item.name}</span>
                  <div className="menu-item-dots"></div>
                  <div className="menu-item-price text-lg font-bold font-Ovo text-accent-purple">
                    {item.prices.small}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Croissants */}
          <div className="mb-16">
            <h2 className="text-4xl mb-8 text-accent-blue font-bold text-center">Croissants</h2>
            <div className="space-y-4">
              {menuItems.croissants.map((item, index) => (
                <div key={index} className="menu-item-container">
                  <span className="menu-item-name text-color-grey-13 text-xl font-bold font-Ovo">{item.name}</span>
                  <div className="menu-item-dots"></div>
                  <div className="menu-item-price text-lg font-bold font-Ovo text-accent-blue">
                    {item.prices.small}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Custom Add-Ons */}
          <div className="mb-16">
            <h2 className="text-4xl mb-8 text-accent-green font-bold text-center">Custom Add-Ons</h2>
            <div className="space-y-4">
              {menuItems.addons.map((item, index) => (
                <div key={index} className="menu-item-container">
                  <span className="menu-item-name text-color-grey-13 text-xl font-bold font-Ovo">{item.name}</span>
                  <div className="menu-item-dots"></div>
                  <div className="menu-item-price text-lg font-bold font-Ovo text-accent-green">
                    {item.prices.small}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center mt-16">
            <p className="text-xl text-gray-600 mb-8">
              Ready to experience our delicious menu? Visit us today!
            </p>
            <Link to="/contact" className="btn btn-accent-purple px-8 py-4 text-lg">
              Get Directions
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Menu; 