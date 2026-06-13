import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[#1A1A1A] text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4 font-display">ISRA</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Islamic Service & Research Association
            </p>
            <p className="text-gray-400 text-sm mt-2">
              Shaping leaders. Transforming lives.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Useful Links</h4>
            <ul className="space-y-2">
              {[
                { href: '/', label: 'Home' },
                { href: '/about', label: 'About Us' },
                { href: '/programmes', label: 'Academics' },
                { href: '/events', label: 'Activities' },
                { href: '/contact', label: 'Contact' },
                { href: '/privacy', label: 'Privacy' },
                { href: '/terms', label: 'Terms' },
                { href: '/dmca', label: 'DMCA' },
                { href: '/press', label: 'Press' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Information</h4>
            <div className="text-gray-400 text-sm space-y-3">
              <p>
                Umarkhadi Nagar, Beach Road,<br />
                Vatanappally, Thrissur Dist,<br />
                Kerala, India — Pin: 680 614
              </p>
              <p>
                Phone: <a href="tel:+919946134424" className="hover:text-white">+91 99461 34424</a>
              </p>
              <p>
                Email: <a href="mailto:isravty@gmail.com" className="hover:text-white">isravty@gmail.com</a>
              </p>
              <p>
                Website: <a href="https://www.isravty.com" className="hover:text-white" target="_blank" rel="noopener noreferrer">www.isravty.com</a>
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-500 text-sm">
            &copy; 2026 isravty.com. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
