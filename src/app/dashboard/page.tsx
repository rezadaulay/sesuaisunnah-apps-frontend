'use client';

import React from 'react';
import Header from '@/components/layout/Header';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import { useAuth } from '@/contexts/AuthContext';

function DashboardContent() {
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-secondary-50">
      {/* App Container */}
      <div className="max-w-md mx-auto bg-white min-h-screen shadow-lg relative overflow-hidden">
        
        {/* Header */}
        <Header
          variant="dashboard"
          title={user?.name || 'User'}
          subtitle="Member sejak Januari 2024"
          showLogo={true}
          rightAction={
            <>
              <button className="text-white/80 hover:text-white transition-colors duration-200">
                <i className="fas fa-bell text-xl"></i>
              </button>
              <button 
                onClick={handleLogout}
                className="text-white/80 hover:text-white transition-colors duration-200"
                title="Logout"
              >
                <i className="fas fa-sign-out-alt text-xl"></i>
              </button>
            </>
          }
        />
        
        {/* Stats Cards */}
        <div className="px-6 -mt-8 mb-6">
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-white rounded-2xl p-4 shadow-soft text-center">
              <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <i className="fas fa-calendar-check text-primary-600 text-xl"></i>
              </div>
              <p className="text-2xl font-bold text-primary-800">12</p>
              <p className="text-xs text-gray-600">Event Diikuti</p>
            </div>
            
            <div className="bg-white rounded-2xl p-4 shadow-soft text-center">
              <div className="w-12 h-12 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <i className="fas fa-book-open text-secondary-600 text-xl"></i>
              </div>
              <p className="text-2xl font-bold text-secondary-800">8</p>
              <p className="text-xs text-gray-600">E-book Dibaca</p>
            </div>
            
            <div className="bg-white rounded-2xl p-4 shadow-soft text-center">
              <div className="w-12 h-12 bg-accent-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <i className="fas fa-heart text-accent-600 text-xl"></i>
              </div>
              <p className="text-2xl font-bold text-accent-800">5</p>
              <p className="text-xs text-gray-600">Donasi</p>
            </div>
          </div>
        </div>
        
        {/* Quick Actions */}
        <div className="px-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Aksi Cepat</h2>
          <div className="grid grid-cols-2 gap-3">
            <a href="/events" className="bg-gradient-secondary text-white p-4 rounded-2xl shadow-medium hover:shadow-glow-secondary transition-all duration-300 transform hover:scale-105">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <i className="fas fa-calendar-alt text-xl"></i>
                </div>
                <div>
                  <p className="font-semibold">Event</p>
                  <p className="text-xs opacity-80">Lihat & Daftar</p>
                </div>
              </div>
            </a>
            
            <a href="/ebooks" className="bg-gradient-primary text-white p-4 rounded-2xl shadow-medium hover:shadow-glow transition-all duration-300 transform hover:scale-105">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <i className="fas fa-book text-xl"></i>
                </div>
                <div>
                  <p className="font-semibold">E-book</p>
                  <p className="text-xs opacity-80">Baca & Download</p>
                </div>
              </div>
            </a>
          </div>
        </div>
        
        {/* Recent Activities */}
        <div className="px-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Aktivitas Terbaru</h2>
          <div className="space-y-3">
            <div className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow duration-200">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-secondary-100 rounded-full flex items-center justify-center">
                  <i className="fas fa-calendar-check text-secondary-600"></i>
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-800">Event &ldquo;Kajian Ramadhan&rdquo;</p>
                  <p className="text-sm text-gray-500">Terdaftar 2 hari yang lalu</p>
                </div>
                <span className="text-xs bg-secondary-100 text-secondary-600 px-2 py-1 rounded-full">Terdaftar</span>
              </div>
            </div>
            
            <div className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow duration-200">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                  <i className="fas fa-book-open text-primary-600"></i>
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-800">E-book &ldquo;Aqidah Ahlus Sunnah&rdquo;</p>
                  <p className="text-sm text-gray-500">Selesai dibaca kemarin</p>
                </div>
                <span className="text-xs bg-primary-100 text-primary-600 px-2 py-1 rounded-full">Selesai</span>
              </div>
            </div>
            
            <div className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow duration-200">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-accent-100 rounded-full flex items-center justify-center">
                  <i className="fas fa-heart text-accent-600"></i>
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-800">Donasi Pembangunan Masjid</p>
                  <p className="text-sm text-gray-500">Rp 100.000 - 3 hari yang lalu</p>
                </div>
                <span className="text-xs bg-accent-100 text-accent-600 px-2 py-1 rounded-full">Sukses</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Upcoming Events */}
        <div className="px-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Event Mendatang</h2>
          <div className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow duration-200">
            <div className="space-y-3">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold text-gray-800">Kajian Rutin Ahad Pagi</h3>
                  <p className="text-sm text-gray-600">Tema: &ldquo;Keutamaan Shalat Berjamaah&rdquo;</p>
                </div>
                <span className="text-xs bg-primary-100 text-primary-600 px-2 py-1 rounded-full">Minggu ini</span>
              </div>
              
              <div className="flex items-center space-x-4 text-sm text-gray-500">
                <span><i className="fas fa-calendar mr-1"></i> Minggu, 25 Agustus 2024</span>
                <span><i className="fas fa-clock mr-1"></i> 08:00 WIB</span>
              </div>
              
              <div className="flex items-center space-x-4 text-sm text-gray-500">
                <span><i className="fas fa-map-marker-alt mr-1"></i> Masjid Al-Ikhlas</span>
                <span><i className="fas fa-users mr-1"></i> 45/100 peserta</span>
              </div>
              
              <a href="/events/1" className="bg-gradient-secondary text-white px-6 py-2 rounded-xl font-semibold hover:bg-secondary-600 transition-colors duration-200 inline-block w-full text-center">
                Lihat Detail
              </a>
            </div>
          </div>
        </div>
        
        {/* Quick Stats */}
        <div className="px-6 mb-20">
          <div className="bg-gradient-primary rounded-3xl p-6 text-white text-center">
            <h3 className="text-lg font-semibold mb-2">Target Ramadhan 2024</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-2xl font-bold">15</p>
                <p className="text-sm opacity-80">Kajian Target</p>
              </div>
              <div>
                <p className="text-2xl font-bold">8</p>
                <p className="text-sm opacity-80">Sudah Diikuti</p>
              </div>
            </div>
            <div className="mt-4">
              <div className="w-full bg-white/20 rounded-full h-2">
                <div className="bg-white h-2 rounded-full" style={{ width: '53%' }}></div>
              </div>
              <p className="text-sm mt-2 opacity-80">53% Tercapai</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <DashboardContent />
    </ProtectedRoute>
  );
}
