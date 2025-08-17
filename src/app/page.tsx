import React from 'react';
import Header from '@/components/layout/Header';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-secondary-50">
      {/* App Container */}
      <div className="max-w-md mx-auto bg-white min-h-screen shadow-lg relative overflow-hidden">
        
        {/* Hero Section */}
        <Header
          variant="hero"
          title="Platform Digital Islami"
          subtitle="Bergabunglah dengan komunitas muslim untuk belajar, berbagi, dan berkontribusi dalam kebaikan"
          showLogo={true}
        />
        
        {/* CTA Buttons */}
        <div className="px-6 -mt-8 mb-8">
          <div className="flex space-x-4 justify-center">
            <a href="/login" className="bg-white text-primary-600 font-semibold px-8 py-4 rounded-2xl hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-glow">
              <i className="fas fa-sign-in-alt mr-2"></i>
              Masuk
            </a>
            <a href="/register" className="border-2 border-white text-white font-semibold px-8 py-4 rounded-2xl hover:bg-white hover:text-primary-600 transition-all duration-300 transform hover:scale-105">
              <i className="fas fa-user-plus mr-2"></i>
              Daftar
            </a>
          </div>
        </div>
        
        {/* Quick Navigation */}
        <div className="px-6 mb-8">
          <div className="grid grid-cols-2 gap-4">
            <a href="/dashboard" className="bg-gradient-primary text-white p-4 rounded-2xl shadow-medium hover:shadow-glow transition-all duration-300 transform hover:scale-105">
              <div className="text-center">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-2">
                  <i className="fas fa-home text-xl"></i>
                </div>
                <p className="font-semibold">Dashboard</p>
                <p className="text-xs opacity-80">Lihat Aktivitas</p>
              </div>
            </a>
            
            <a href="/events" className="bg-gradient-secondary text-white p-4 rounded-2xl shadow-medium hover:shadow-glow-secondary transition-all duration-300 transform hover:scale-105">
              <div className="text-center">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-2">
                  <i className="fas fa-calendar-alt text-xl"></i>
                </div>
                <p className="font-semibold">Events</p>
                <p className="text-xs opacity-80">Lihat & Daftar</p>
              </div>
            </a>
          </div>
        </div>
        
        {/* Features Section */}
        <div className="px-6 py-12">
          <h2 className="text-2xl font-bold text-gray-800 text-center mb-8">Fitur Unggulan</h2>
          
          <div className="space-y-6">
            {/* Feature 1: Events */}
            <Card variant="feature">
              <div className="flex items-start space-x-4">
                <div className="w-16 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center flex-shrink-0">
                  <i className="fas fa-calendar-alt text-white text-2xl"></i>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">Event & Kajian</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Ikuti berbagai event islami, kajian rutin, workshop, dan seminar yang diselenggarakan oleh para ustadz dan ahli agama terpercaya.
                  </p>
                </div>
              </div>
            </Card>
            
            {/* Feature 2: E-books */}
            <Card variant="feature">
              <div className="flex items-start space-x-4">
                <div className="w-16 h-16 bg-gradient-secondary rounded-2xl flex items-center justify-center flex-shrink-0">
                  <i className="fas fa-book-open text-white text-2xl"></i>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">E-book & Audio Book</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Akses ribuan e-book islami berkualitas tinggi, dari aqidah hingga fiqh, lengkap dengan versi audio book untuk didengarkan.
                  </p>
                </div>
              </div>
            </Card>
            
            {/* Feature 3: Donation */}
            <Card variant="feature">
              <div className="flex items-start space-x-4">
                <div className="w-16 h-16 bg-gradient-accent rounded-2xl flex items-center justify-center flex-shrink-0">
                  <i className="fas fa-heart text-white text-2xl"></i>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">Donasi & Sedekah</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Berikan donasi dan sedekah untuk berbagai program kebaikan seperti pembangunan masjid, beasiswa hafidz, dan bantuan bencana.
                  </p>
                </div>
              </div>
            </Card>
            
            {/* Feature 4: Community */}
            <Card variant="feature">
              <div className="flex items-start space-x-4">
                <div className="w-16 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center flex-shrink-0">
                  <i className="fas fa-users text-white text-2xl"></i>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">Komunitas Muslim</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Bergabung dengan komunitas muslim yang aktif, berbagi ilmu, dan saling mendukung dalam kebaikan dan ibadah.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
        
        {/* Stats Section */}
        <div className="px-6 py-8 bg-gradient-secondary">
          <div className="text-center text-white">
            <h2 className="text-2xl font-bold mb-8">Dampak Kami</h2>
            
            <div className="grid grid-cols-2 gap-6">
              <div>
                <p className="text-3xl font-bold mb-2">10K+</p>
                <p className="text-white/80">Member Aktif</p>
              </div>
              <div>
                <p className="text-3xl font-bold mb-2">500+</p>
                <p className="text-white/80">Event Sukses</p>
              </div>
              <div>
                <p className="text-3xl font-bold mb-2">1K+</p>
                <p className="text-white/80">E-book Tersedia</p>
              </div>
              <div>
                <p className="text-3xl font-bold mb-2">Rp 2M+</p>
                <p className="text-white/80">Donasi Terkumpul</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Testimonials */}
        <div className="px-6 py-12">
          <h2 className="text-2xl font-bold text-gray-800 text-center mb-8">Apa Kata Mereka</h2>
          
          <div className="space-y-6">
            <Card variant="testimonial">
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                  <span className="text-primary-600 font-semibold">A</span>
                </div>
                <div>
                  <p className="font-semibold text-gray-800">Ahmad Fauzi</p>
                  <p className="text-sm text-gray-500">Member Aktif</p>
                </div>
              </div>
              <p className="text-gray-600 italic">
                &ldquo;Aplikasi ini sangat membantu saya dalam belajar agama. Event-event yang diselenggarakan berkualitas tinggi dan e-book yang tersedia sangat lengkap.&rdquo;
              </p>
            </Card>
            
            <Card variant="testimonial">
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-12 h-12 bg-secondary-100 rounded-full flex items-center justify-center">
                  <span className="text-secondary-600 font-semibold">F</span>
                </div>
                <div>
                  <p className="font-semibold text-gray-800">Fatimah Zahra</p>
                  <p className="text-sm text-gray-500">Member Baru</p>
                </div>
              </div>
              <p className="text-gray-600 italic">
                &ldquo;Baru bergabung 2 bulan lalu, sudah ikut 3 event dan baca 5 e-book. Interface yang user-friendly dan konten yang berkualitas.&rdquo;
              </p>
            </Card>
          </div>
        </div>
        
        {/* CTA Section */}
        <div className="px-6 py-12 bg-gradient-primary rounded-t-3xl mb-20">
          <div className="text-center text-white">
            <h2 className="text-2xl font-bold mb-4">Bergabung Sekarang</h2>
            <p className="text-white/90 mb-8">
              Mulai perjalanan spiritual Anda bersama ribuan muslim lainnya
            </p>
            
            <div className="flex space-x-4 justify-center">
              <a href="/register" className="bg-white text-primary-600 font-semibold px-8 py-4 rounded-2xl hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-glow">
                <i className="fas fa-user-plus mr-2"></i>
                Daftar Gratis
              </a>
              <a href="/login" className="border-2 border-white text-white font-semibold px-8 py-4 rounded-2xl hover:bg-white hover:text-primary-600 transition-all duration-300 transform hover:scale-105">
                <i className="fas fa-sign-in-alt mr-2"></i>
                Masuk
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
