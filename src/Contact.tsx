import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Contact: React.FC = () => {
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

      {/* Contact Information Section */}
      <section className="py-20 px-8 bg-white" style={{marginTop: '140px'}}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-6xl mb-8 text-gray-800 font-sans">
              Contact <span className="text-accent-blue">Us</span>
            </h1>
            <p className="text-3xl text-gray-600 max-w-4xl mx-auto mb-10">
              We'd love to hear from you and welcome you to our community
            </p>
            <div className="divider-accent-blue"></div>
            <p className="text-2xl text-gray-600 max-w-4xl mx-auto">
              Whether you have questions, want to place an order, or just want to say hello,
              we're here to help. Stop by for a visit or reach out to us directly.
            </p>
          </div>

          {/* Contact Details Grid */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="card card-accent-purple p-8 text-center">
              <h3 className="text-2xl font-bold mb-4 text-accent-purple">Visit Us</h3>
              <p className="text-lg text-gray-600 mb-4">
                2960 Clement St<br/>
                San Francisco, CA 94121
              </p>
              <Link to="https://www.google.com/maps/dir//2960+Clement+St,+San+Francisco,+CA+94121" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="btn btn-accent-purple px-6 py-3">
                Get Directions
              </Link>
            </div>

            <div className="card card-accent-blue p-8 text-center">
              <h3 className="text-2xl font-bold mb-4 text-accent-blue">Call Us</h3>
              <p className="text-lg text-gray-600 mb-4">
                (555) 123-4567
              </p>
              <p className="text-sm text-gray-500 mb-4">
                For pickup orders and reservations
              </p>
              <a href="tel:+15551234567" className="btn btn-accent-blue px-6 py-3">
                Call Now
              </a>
            </div>

            <div className="card card-accent-green p-8 text-center">
              <h3 className="text-2xl font-bold mb-4 text-accent-green">Hours</h3>
              <p className="text-lg text-gray-600 mb-4">
                Monday - Friday: 7:00 AM - 10:00 PM<br/>
                Saturday - Sunday: 8:00 AM - 11:00 PM
              </p>
              <p className="text-sm text-gray-500">
                We're open daily for your convenience
              </p>
            </div>
          </div>

          {/* Map Section */}
          <div className="mb-16">
            <h2 className="text-4xl mb-8 text-gray-800 font-bold text-center">
              Find <span className="text-accent-pink">Us</span>
            </h2>
            <div className="bg-gray-50 rounded-lg overflow-hidden shadow-lg">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.342280625182!2d-122.49347208!3d37.78201756!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085870768cda713%3A0x4a91c17def119769!2sThe%20Art%20Bistro%2C%202960%20Clement%20St%2C%20San%20Francisco%2C%20CA%2094121%2C%20USA!5e0!3m2!1sen!2sca!4v1754286570996!5m2!1sen!2sca"
                width="100%"
                height="450"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="The Art Bistro Location"
              ></iframe>
            </div>
          </div>

          {/* Additional Information */}
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-3xl font-bold mb-6 text-gray-800">Special Events</h3>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                Looking to host a special event? Our beautiful space is perfect for intimate gatherings, 
                art shows, creative workshops, and more. We'd love to help make your event memorable.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                Contact us to discuss your vision and we'll work together to create something truly special.
              </p>
              <Link to="mailto:events@theartbistro.com" className="btn btn-accent-pink px-6 py-3">
                Inquire About Events
              </Link>
            </div>

            <div>
              <h3 className="text-3xl font-bold mb-6 text-gray-800">Art Exhibitions</h3>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                Are you a local artist interested in showcasing your work? We regularly host rotating 
                art exhibitions and would love to feature your creativity in our space.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                Our walls are always ready to tell new stories through art.
              </p>
              <Link to="mailto:art@theartbistro.com" className="btn btn-accent-green px-6 py-3">
                Submit Your Art
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl mb-6 text-gray-800 font-Ovo">
            Ready to <span className="text-accent-orange">Visit</span>?
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            We can't wait to welcome you to The Art Bistro. Come experience our warm atmosphere, 
            delicious food, and inspiring art for yourself.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/menu" className="btn btn-accent-purple px-8 py-4 text-lg">
              View Our Menu
            </Link>
            <Link to="/about" className="btn btn-accent-blue px-8 py-4 text-lg">
              Learn More
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact; 
export default Contact; 