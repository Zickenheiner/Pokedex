import { Link, useLocation } from 'react-router-dom';
import { cn } from '../utils/cn';

export default function Navbar() {
  const links = [
    { name: 'Home', href: '/' },
    { name: 'Pokemon', href: '/pokemon' },
  ];

  const location = useLocation();

  return (
    <nav className="bg-dark-blue h-15 flex items-center justify-between p-4">
      <div className="flex items-center gap-2">
        <img src="/images/pokeball.png" alt="Pokeball" className="w-10 h-10" />
        <p className="bangers text-2xl">POKEDEX</p>
      </div>
      <div className="flex items-center gap-4">
        {links.map((link) => (
          <Link
            key={link.name}
            to={link.href}
            className={cn(
              'text-white transition duration-300 py-1 px-4 rounded-full',
              location.pathname === link.href
                ? 'text-yellow'
                : 'hover:bg-yellow/50',
            )}
          >
            {link.name}
          </Link>
        ))}
      </div>
    </nav>
  );
}
