'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const Navigation = () => {
  const pathname = usePathname();

  const navItems = [
    { href: '/', icon: 'fas fa-home', label: 'Home', active: pathname === '/' },
    { href: '/events', icon: 'fas fa-calendar-alt', label: 'Events', active: pathname.startsWith('/events') },
    { href: '/ebooks', icon: 'fas fa-book-open', label: 'E-books', active: pathname.startsWith('/ebooks') },
    { href: '/donation', icon: 'fas fa-heart', label: 'Donasi', active: pathname.startsWith('/donation') },
    { href: '/profile', icon: 'fas fa-user', label: 'Profile', active: pathname.startsWith('/profile') },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2 z-50">
      <div className="max-w-md mx-auto">
        <div className="flex justify-around items-center">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center py-2 px-3 rounded-lg transition-all duration-200 ${
                item.active
                  ? 'text-primary-600 bg-primary-50'
                  : 'text-gray-400 hover:text-gray-600 hover:bg-gray-50'
              }`}
            >
              <i className={`${item.icon} text-lg`}></i>
              <span className="text-xs mt-1 font-medium">{item.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
