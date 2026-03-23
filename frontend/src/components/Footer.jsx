import { Link } from "react-router-dom";
import { GraduationCap, Twitter, Linkedin, Facebook, Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white w-full border-t border-gray-700">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="bg-green-400 p-2 rounded-lg">
                <GraduationCap className="h-6 w-6 text-gray-900" />
              </div>
              <span className="text-xl font-bold text-white">AlumniLink</span>
            </div>
            <p className="text-gray-400 text-sm">
              Connecting alumni and students for a stronger community and brighter future.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/student-login" className="text-gray-400 hover:text-green-400 transition-colors text-sm">
                  Student Login
                </Link>
              </li>
              <li>
                <Link to="/alumni-login" className="text-gray-400 hover:text-green-400 transition-colors text-sm">
                  Alumni Login
                </Link>
              </li>
              <li>
                <Link to="/register" className="text-gray-400 hover:text-green-400 transition-colors text-sm">
                  Register
                </Link>
              </li>
              <li>
                <Link to="/directory" className="text-gray-400 hover:text-green-400 transition-colors text-sm">
                  Directory
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Contact Us</h3>
            <ul className="space-y-2">
              <li className="flex items-center space-x-2 text-gray-400 text-sm">
                <Mail className="h-4 w-4 text-green-400" />
                <span>info@alumnilink.edu</span>
              </li>
              <li className="flex items-center space-x-2 text-gray-400 text-sm">
                <Phone className="h-4 w-4 text-green-400" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center space-x-2 text-gray-400 text-sm">
                <MapPin className="h-4 w-4 text-green-400" />
                <span>123 University Ave, Campus City</span>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Follow Us</h3>
            <div className="flex space-x-4">
              <Link 
                to="#" 
                aria-label="Twitter" 
                className="bg-gray-800 p-3 rounded-lg hover:bg-green-400 hover:text-gray-900 transition-all duration-300"
              >
                <Twitter className="h-5 w-5 text-gray-400" />
              </Link>
              <Link 
                to="#" 
                aria-label="LinkedIn" 
                className="bg-gray-800 p-3 rounded-lg hover:bg-green-400 hover:text-gray-900 transition-all duration-300"
              >
                <Linkedin className="h-5 w-5 text-gray-400" />
              </Link>
              <Link 
                to="#" 
                aria-label="Facebook" 
                className="bg-gray-800 p-3 rounded-lg hover:bg-green-400 hover:text-gray-900 transition-all duration-300"
              >
                <Facebook className="h-5 w-5 text-gray-400" />
              </Link>
            </div>
            <div className="mt-4">
              <p className="text-gray-400 text-sm mb-2">Subscribe to our newsletter</p>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-l-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent"
                />
                <button className="bg-green-400 text-gray-900 px-4 py-2 rounded-r-lg hover:bg-green-500 transition-colors font-medium">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © {new Date().getFullYear()} AlumniLink. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link to="/privacy" className="text-gray-400 hover:text-green-400 transition-colors text-sm">
                Privacy Policy
              </Link>
              <Link to="/terms" className="text-gray-400 hover:text-green-400 transition-colors text-sm">
                Terms of Service
              </Link>
              <Link to="/help" className="text-gray-400 hover:text-green-400 transition-colors text-sm">
                Help Center
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
