'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Header from '@/components/layout/Header';

export default function EventNotFound() {
  const router = useRouter();
  
  const handleBackClick = () => {
    router.back();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-secondary-50">
      <div className="max-w-md mx-auto bg-white min-h-screen shadow-lg relative overflow-hidden">
        
        {/* Header */}
        <Header
          variant="page"
          title="Event Tidak Ditemukan"
          showBackButton={true}
          onBackClick={handleBackClick}
        />

        <div className="flex items-center justify-center min-h-[400px] px-6">
          <div className="text-center">
            <i className="fas fa-calendar-times text-red-500 text-4xl mb-4"></i>
            <h2 className="text-xl font-semibold text-gray-800 mb-2">Event Tidak Ditemukan</h2>
            <p className="text-gray-600 mb-6">
              Event yang Anda cari tidak ditemukan atau mungkin sudah dihapus.
            </p>
            
            <div className="space-y-3">
              <Link 
                href="/events"
                className="block w-full bg-primary-500 text-white px-6 py-3 rounded-xl font-medium hover:bg-primary-600 transition-colors"
              >
                Lihat Semua Events
              </Link>
              
              <button 
                onClick={handleBackClick}
                className="block w-full bg-white text-gray-600 border-2 border-gray-200 px-6 py-3 rounded-xl font-medium hover:bg-gray-50 transition-colors"
              >
                Kembali
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
