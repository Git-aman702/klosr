// app/(marketing)/footer.tsx
'use client';

import { motion } from 'framer-motion';
import { Heart, Twitter, Instagram, Github, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="col-span-1 md:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center space-x-2 mb-4"
            >
              <div className="w-7 h-7 bg-gradient-to-r from-violet-500 to-pink-500 rounded-lg flex items-center justify-center">
                <Heart className="w-4 h-4 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">
                KLOSR
              </span>
            </motion.div>
            <p className="text-sm text-gray-600 max-w-md leading-relaxed mb-6">
              Redefining relationships through clear communication and healthy boundaries. 
              Built for the digital generation.
            </p>
            <div className="flex space-x-3">
              {[
                { Icon: Twitter, href: "#", label: "Twitter" },
                { Icon: Instagram, href: "#", label: "Instagram" },
                { Icon: Github, href: "#", label: "GitHub" },
                { Icon: Mail, href: "#", label: "Email" }
              ].map(({ Icon, href, label }, index) => (
                <motion.a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 bg-gray-100 rounded-lg flex items-center justify-center hover:bg-violet-100 hover:text-violet-600 transition-colors text-gray-600"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4 text-sm">Product</h3>
            <ul className="space-y-3">
              {['Features', 'How it works', 'Pricing', 'Status'].map((item) => (
                <li key={item}>
                  <a 
                    href="#" 
                    className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4 text-sm">Support</h3>
            <ul className="space-y-3">
              {['Help center', 'Privacy policy', 'Terms of use', 'Contact us'].map((item) => (
                <li key={item}>
                  <a 
                    href="#" 
                    className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-200 mt-12 pt-6 flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
          <p className="text-xs text-gray-500">
            © 2025 KLOSR. All rights reserved.
          </p>
          <div className="flex items-center space-x-6">
            <a href="#" className="text-xs text-gray-500 hover:text-gray-700 transition-colors">
              Status
            </a>
            <a href="#" className="text-xs text-gray-500 hover:text-gray-700 transition-colors">
              Blog
            </a>
            <a href="#" className="text-xs text-gray-500 hover:text-gray-700 transition-colors">
              Careers
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
