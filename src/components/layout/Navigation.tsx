'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';

const Navigation = () => {
  const pathname = usePathname();
  const { user, isAuthenticated } = useAuth();

  const navItems = [
    { href: '/', icon: 'fas fa-home', label: 'Home', active: pathname === '/' },
    { href: '/events', icon: 'fas fa-calendar-alt', label: 'Events', active: pathname.startsWith('/events') },
    { href: '/ebooks', icon: 'fas fa-book-open', label: 'E-books', active: pathname.startsWith('/ebooks') },
    { href: '/donation', icon: 'fas fa-heart', label: 'Donasi', active: pathname.startsWith('/donation') },
    { href: '/profile', icon: 'fas fa-user', label: 'Profile', active: pathname.startsWith('/profile') },
  ];

  // Filter navigation items based on authentication
  const filteredNavItems = isAuthenticated ? navItems : navItems.filter(item => 
    ['/', '/events', '/ebooks', '/donation'].includes(item.href)
  );

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2 z-50">
      <div className="max-w-md mx-auto">
        <div className="flex justify-around items-center">
          {filteredNavItems.map((item) => (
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
          
          {/* User Menu / Login Button */}
          {isAuthenticated ? (
            <div className="flex flex-col items-center">
              <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                <i className="fas fa-user text-primary-600 text-sm"></i>
              </div>
              <span className="text-xs mt-1 font-medium text-primary-600">
                {user?.name?.split(' ')[0] || 'User'}
              </span>
            </div>
          ) : (
            <div className="flex flex-col items-center space-y-1">
              <Link
                href="/login"
                className={`flex flex-col items-center py-1 px-2 rounded-lg transition-all duration-200 ${
                  pathname === '/login'
                    ? 'text-primary-600 bg-primary-50'
                    : 'text-gray-400 hover:text-gray-600 hover:bg-gray-50'
                }`}
              >
                <i className="fas fa-sign-in-alt text-sm"></i>
                <span className="text-xs font-medium">Login</span>
              </Link>
              <Link
                href="/register"
                className={`flex flex-col items-center py-1 px-2 rounded-lg transition-all duration-200 ${
                  pathname === '/register'
                    ? 'text-primary-600 bg-primary-50'
                    : 'text-gray-400 hover:text-gray-600 hover:bg-gray-50'
                }`}
              >
                <i className="fas fa-user-plus text-sm"></i>
                <span className="text-xs font-medium">Daftar</span>
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
