'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/layout/Header';
import { Event, EventWithDocumentation } from '@/lib/api';

interface EventsClientProps {
  featuredEvents: Event[];
  events: Event[];
  eventsWithDocs: EventWithDocumentation[];
}

export default function EventsClient({ featuredEvents, events, eventsWithDocs }: EventsClientProps) {
  const router = useRouter();
  
  // Generate structured data for SEO
  const generateStructuredData = () => {
    const allEvents = [...featuredEvents, ...events];
    
    return {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "Daftar Events",
      "description": "Kumpulan event, workshop, seminar, dan kegiatan islami",
      "numberOfItems": allEvents.length,
      "itemListElement": allEvents.map((event, index) => ({
        "@type": "Event",
        "position": index + 1,
        "name": event.title,
        "description": event.description,
        "startDate": event.start_date,
        "endDate": event.end_date,
        "location": {
          "@type": "Place",
          "name": event.location
        },
        "organizer": {
          "@type": "Organization",
          "name": event.creator?.name || "Sesuai Sunnah"
        },
        "offers": event.requires_registration ? {
          "@type": "Offer",
          "availability": event.status === 'registration_open' ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
          "price": "0",
          "priceCurrency": "IDR"
        } : undefined
      }))
    };
  };

  const handleBackClick = () => {
    // Cek apakah ada halaman sebelumnya dalam history
    if (window.history.length > 1) {
      router.back();
    } else {
      // Jika tidak ada history, redirect ke dashboard
      router.push('/dashboard');
    }
  };

  // Format date helper
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  // Format date only (without time)
  const formatDateOnly = (dateString: string) => {
    if (!dateString) return 'Tanggal belum ditentukan';
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  // Get category from event title/description
  const getEventCategory = (event: Event) => {
    const title = event.title.toLowerCase();
    const description = event.description.toLowerCase();
    
    if (title.includes('kajian') || description.includes('kajian')) return 'Kajian';
    if (title.includes('workshop') || description.includes('workshop')) return 'Workshop';
    if (title.includes('seminar') || description.includes('seminar')) return 'Seminar';
    if (title.includes('charity') || description.includes('charity') || 
        title.includes('donasi') || description.includes('donasi')) return 'Charity';
    
    return 'Event';
  };

  // Get category color
  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Kajian': return 'bg-primary-100 text-primary';
      case 'Workshop': return 'bg-secondary-100 text-secondary';
      case 'Seminar': return 'bg-accent-100 text-accent-600';
      case 'Charity': return 'bg-green-100 text-green-600';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  // Get registration status info
  const getRegistrationStatus = (event: Event) => {
    if (event.status === 'event_closed') {
      return { text: 'Event Ditutup', color: 'bg-red-100 text-red-600', disabled: true };
    }
    
    if (!event.requires_registration) {
      return { text: 'Tidak Perlu Daftar', color: 'bg-gray-100 text-gray-600', disabled: true };
    }
    
    if (event.status === 'registration_open') {
      if (event.max_participants && event.current_participants >= event.max_participants) {
        return { text: 'Kuota Penuh', color: 'bg-orange-100 text-orange-600', disabled: true };
      }
      return { text: 'Daftar Sekarang', color: 'bg-green-100 text-green-600', disabled: false };
    }
    
    if (event.status === 'registration_closed') {
      return { text: 'Pendaftaran Ditutup', color: 'bg-yellow-100 text-yellow-600', disabled: true };
    }
    
    return { text: 'Belum Dibuka', color: 'bg-blue-100 text-blue-600', disabled: true };
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-secondary-50">
      {/* Structured Data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(generateStructuredData())
        }}
      />
      
      {/* App Container */}
      <div className="max-w-md mx-auto bg-white min-h-screen shadow-lg relative overflow-hidden">
        
        {/* Header */}
        <Header
          variant="page"
          title="Events"
          showBackButton={true}
          onBackClick={handleBackClick}
        />

        <div className='mt-5'></div>
        
        {/* Featured Events */}
        {featuredEvents.length > 0 && (
          <div className="px-6 mb-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">Event Unggulan</h2>
            {featuredEvents.map((event) => (
              <div key={event.id} className="bg-gradient-secondary rounded-3xl p-6 text-white relative overflow-hidden mb-4">
                {/* Background Pattern */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
                
                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <span className="bg-white/20 text-white px-3 py-1 rounded-full text-xs font-medium">Featured</span>
                    </div>
                    <div className="text-right">
                      <p className="text-white/80 text-sm">{formatDateOnly(event.start_date)}</p>
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold mb-2">{event.title}</h3>
                  <p className="text-white/90 mb-4">{event.description}</p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 text-sm">
                      <span><i className="fas fa-map-marker-alt mr-1"></i> {event.location || 'Lokasi belum ditentukan'}</span>
                      <span><i className="fas fa-users mr-1"></i> {event.current_participants}/{event.max_participants || '∞'} peserta</span>
                    </div>
                    <a 
                      href={`/events/${event.slug}`} 
                      className="bg-white text-secondary-600 border border-white hover:bg-gray-100 px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200"
                    >
                      Daftar
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
        
        {/* Events with Documentation */}
        {eventsWithDocs.length > 0 && (
          <div className="px-6 mb-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">Event dengan Dokumentasi</h2>
            <div className="space-y-3">
              {eventsWithDocs.map((event) => (
                <div key={event.id} className="bg-gradient-to-r from-accent-50 to-accent-100 rounded-2xl p-4 border border-accent-200">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-800 mb-1">{event.title}</h3>
                      <p className="text-sm text-gray-600 mb-2">{event.description}</p>
                      <div className="flex items-center space-x-4 text-xs text-gray-500">
                        <span><i className="fas fa-calendar mr-1"></i> {formatDateOnly(event.start_date)}</span>
                        <span><i className="fas fa-map-marker-alt mr-1"></i> {event.location || 'Lokasi belum ditentukan'}</span>
                      </div>
                    </div>
                    <div className="text-right ml-3">
                      <div className="bg-accent-500 text-white px-2 py-1 rounded-full text-xs font-medium mb-2">
                        <i className="fas fa-camera mr-1"></i> {event.documentation_summary.total_files} Media
                      </div>
                      <a 
                        href={`/events/${event.slug}`} 
                        className="text-accent-600 hover:text-accent-700 text-sm font-medium"
                      >
                        Lihat Dokumentasi →
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        
        {/* All Events */}
        <div className="px-6 mb-7">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Semua Event</h2>
          {events.length === 0 ? (
            <div className="text-center py-8">
              <i className="fas fa-calendar-times text-gray-400 text-4xl mb-4"></i>
              <p className="text-gray-500">Tidak ada event yang ditemukan</p>
            </div>
          ) : (
            <div className="space-y-4">
              {events.map((event) => {
                const category = getEventCategory(event);
                const categoryColor = getCategoryColor(category);
                const status = getRegistrationStatus(event);
                
                return (
                  <div key={event.id} className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow duration-200">
                    <div className="space-y-3">
                      {/* Status Badge */}
                      <div className="flex items-center justify-between">
                        <span className={`text-xs px-2 py-1 rounded-full ${status.color}`}>
                          {status.text}
                        </span>
                        <span className={`text-xs px-2 py-1 rounded-full ${categoryColor}`}>
                          {category}
                        </span>
                      </div>
                      
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-semibold text-gray-800">{event.title}</h3>
                          <p className="text-sm text-gray-600">{event.description}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <span><i className="fas fa-calendar mr-1"></i> {formatDateOnly(event.start_date)}</span>
                      </div>
                      
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <span><i className="fas fa-map-marker-alt mr-1"></i> {event.location || 'Lokasi belum ditentukan'}</span>
                        <span><i className="fas fa-users mr-1"></i> {event.current_participants}/{event.max_participants || '∞'} peserta</span>
                      </div>
                      
                      <div className="flex space-x-2">
                        <a href={`/events/${event.slug}`} className="flex-1 bg-white text-primary border-2 border-primary-500 px-4 py-2 rounded-xl font-medium hover:bg-primary-50 transition-all duration-200 text-center flex items-center justify-center">
                          Detail
                        </a>
                        {(() => {
                          if (status.disabled) {
                            return (
                              <span className={`flex-1 px-4 py-2 rounded-xl font-medium text-center cursor-not-allowed flex items-center justify-center ${status.color}`}>
                                {status.text}
                              </span>
                            );
                          }
                          return (
                            <a href={`/events/${event.slug}/register`} className="flex-1 bg-gradient-secondary text-white px-4 py-2 rounded-xl font-medium hover:bg-secondary-600 transition-all duration-200 text-center flex items-center justify-center">
                              {status.text}
                            </a>
                          );
                        })()}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
