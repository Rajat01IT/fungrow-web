import { Link } from 'react-router-dom';

function Footer() {
  const year = new Date().getFullYear();
  const links = {
    platform: [
      { name: 'Teen', path: '/teen' },
      { name: 'Company', path: '/company' },
      { name: 'Projects', path: '/projects' },
      { name: 'Pricing', path: '/pricing' },
    ],
    company: [
      { name: 'About', path: '/about' },
      { name: 'Contact', path: '/contact' },
      { name: 'Careers', path: '/careers' },
      { name: 'Blog', path: '/blog' },
    ],
    support: [
      { name: 'Help Center', path: '/help' },
      { name: 'Privacy Policy', path: '/privacy' },
      { name: 'Terms of Service', path: '/terms' },
      { name: 'Cookie Policy', path: '/cookies' },
    ],
    social: [
      { name: 'Twitter', path: '#', icon: 'X' },
      { name: 'LinkedIn', path: '#', icon: 'in' },
      { name: 'Instagram', path: '#', icon: 'IG' },
      { name: 'YouTube', path: '#', icon: 'YT' },
    ],
  };

  return (
    <footer className="bg-secondary dark:bg-dark-900 text-gray-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
          <div className="col-span-2 md:col-span-2 lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl gradient-bg flex items-center justify-center text-white font-bold text-lg">F</div>
              <span className="font-heading font-bold text-xl text-white">Funngro</span>
            </Link>
            <p className="text-sm text-gray-400 mb-4 leading-relaxed">
              Empowering teens to learn real-world skills, work on projects, and earn money. Join thousands of teens building their future.
            </p>
            <div className="flex gap-3">
              {links.social.map((s) => (
                <a key={s.name} href={s.path} className="w-9 h-9 rounded-lg bg-dark-700 hover:bg-primary/20 hover:text-primary flex items-center justify-center text-sm transition-all" aria-label={s.name} target="_blank" rel="noopener noreferrer">{s.icon}</a>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-heading font-semibold text-white mb-4">Platform</h3>
            <ul className="space-y-3">
              {links.platform.map((l) => (
                <li key={l.name}><Link to={l.path} className="text-sm text-gray-400 hover:text-primary transition-colors">{l.name}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-heading font-semibold text-white mb-4">Company</h3>
            <ul className="space-y-3">
              {links.company.map((l) => (
                <li key={l.name}><Link to={l.path} className="text-sm text-gray-400 hover:text-primary transition-colors">{l.name}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-heading font-semibold text-white mb-4">Support</h3>
            <ul className="space-y-3">
              {links.support.map((l) => (
                <li key={l.name}><Link to={l.path} className="text-sm text-gray-400 hover:text-primary transition-colors">{l.name}</Link></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-t border-dark-700 pt-8 pb-6">
          <div className="max-w-xl mx-auto text-center">
            <h3 className="font-heading font-semibold text-white mb-2">Stay Updated</h3>
            <p className="text-sm text-gray-400 mb-4">Get the latest updates on new projects, features, and teen success stories.</p>
            <form className="flex gap-2 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Enter your email" className="flex-1 px-4 py-2.5 rounded-xl bg-dark-800 border border-dark-600 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-primary transition-colors" aria-label="Email for newsletter" required />
              <button type="submit" className="px-5 py-2.5 rounded-xl gradient-bg text-white text-sm font-semibold hover:shadow-lg hover:shadow-primary/30 transition-all">Subscribe</button>
            </form>
          </div>
        </div>
        <div className="border-t border-dark-700 pt-6 mt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>&copy; {year} Funngro. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/privacy" className="hover:text-primary transition-colors">Privacy</Link>
            <Link to="/terms" className="hover:text-primary transition-colors">Terms</Link>
            <Link to="/cookies" className="hover:text-primary transition-colors">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
