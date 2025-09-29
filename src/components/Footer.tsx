import { Link, Twitter, Facebook, Linkedin, Github } from 'lucide-react';

const footerLinks = {
  Platform: [
    { name: 'Link Shortener', href: '#' },
    { name: 'QR Code Generator', href: '#' },
    { name: 'Analytics', href: '#' },
    { name: 'Custom Domains', href: '#' },
    { name: 'API', href: '#' }
  ],
  Solutions: [
    { name: 'For Business', href: '#' },
    { name: 'For Creators', href: '#' },
    { name: 'For Developers', href: '#' },
    { name: 'For Marketing', href: '#' },
    { name: 'Enterprise', href: '#' }
  ],
  Resources: [
    { name: 'Help Center', href: '#' },
    { name: 'Blog', href: '#' },
    { name: 'Guides', href: '#' },
    { name: 'API Documentation', href: '#' },
    { name: 'Status Page', href: '#' }
  ],
  Company: [
    { name: 'About Us', href: '#' },
    { name: 'Careers', href: '#' },
    { name: 'Contact', href: '#' },
    { name: 'Privacy Policy', href: '#' },
    { name: 'Terms of Service', href: '#' }
  ]
};

const socialLinks = [
  { name: 'Twitter', icon: Twitter, href: '#' },
  { name: 'Facebook', icon: Facebook, href: '#' },
  { name: 'LinkedIn', icon: Linkedin, href: '#' },
  { name: 'GitHub', icon: Github, href: '#' }
];

export default function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
          {/* Logo and Description */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="bg-gradient-to-r from-blue-500 to-orange-500 p-2 rounded-lg">
                <Link className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-white">LinkQR</span>
            </div>
            <p className="text-gray-400 mb-6 max-w-sm">
              Build stronger digital connections with our powerful URL shortener, 
              QR code generator, and analytics platform.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    className="text-gray-400 hover:text-white transition-colors"
                    aria-label={social.name}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Footer Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-white font-semibold mb-4">{category}</h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-white transition-colors"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2024 LinkQR. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
              Terms of Service
            </a>
            <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}