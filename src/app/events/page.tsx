'use client';

import React, { useState } from 'react';
import Header from '@/components/layout/Header';

export default function EventsPage() {
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['Semua', 'Kajian', 'Workshop', 'Seminar', 'Charity'];
  
  const events = [
    {
      id: 1,
      title: 'Kajian Ramadhan Spesial',
      description: 'Kajian rutin setiap malam Ramadhan dengan tema "Keutamaan Bulan Suci"',
      date: '15 Maret 2024',
      time: '19:00 WIB',
      location: 'Masjid Al-Ikhlas',
      participants: '45/100',
      category: 'Kajian',
      featured: true,
      image: '/api/placeholder/300/200'
    },
    {
      id: 2,
      title: 'Workshop Menulis Arab',
      description: 'Belajar menulis huruf Arab dengan benar dan indah bersama Ustadz Ahmad',
      date: '20 Maret 2024',
      time: '14:00 WIB',
      location: 'Pusat Kajian Islam',
      participants: '30/50',
      category: 'Workshop',
      featured: false,
      image: '/api/placeholder/300/200'
    },
    {
      id: 3,
      title: 'Seminar Parenting Islami',
      description: 'Tips dan trik mendidik anak sesuai ajaran Islam di era digital',
      date: '25 Maret 2024',
      time: '09:00 WIB',
      location: 'Auditorium Islamic Center',
      participants: '120/200',
      category: 'Seminar',
      featured: false,
      image: '/api/placeholder/300/200'
    },
    {
      id: 4,
      title: 'Charity untuk Palestina',
      description: 'Penggalangan dana untuk membantu saudara muslim di Palestina',
      date: '30 Maret 2024',
      time: '16:00 WIB',
      location: 'Lapangan Masjid Agung',
      participants: '200/500',
      category: 'Charity',
      featured: false,
      image: '/api/placeholder/300/200'
    }
  ];

  const filteredEvents = events.filter(event => {
    const matchesCategory = selectedCategory === 'Semua' || event.category === selectedCategory;
    const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         event.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-secondary-50">
      {/* App Container */}
      <div className="max-w-md mx-auto bg-white min-h-screen shadow-lg relative overflow-hidden">
        
        {/* Header */}
        <Header
          variant="page"
          title="Events"
          showBackButton={true}
          // rightAction={
          //   <button className="text-white text-xl">
          //     <i className="fas fa-search"></i>
          //   </button>
          // }
        />

        <div className='mt-5'></div>
        
        {/* Search Bar */}
        {/* <div className="px-6 -mt-6 mb-6">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <i className="fas fa-search text-gray-400"></i>
            </div>
            <input 
              type="text" 
              placeholder="Cari event..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-white rounded-2xl shadow-soft border-2 border-gray-100 focus:border-primary-500 focus:ring-4 focus:ring-primary-100 transition-all duration-300"
            />
          </div>
        </div> */}
        
        {/* Category Filter */}
        {/* <div className="px-6 mb-6 mt-2">
          <div className="flex space-x-3 overflow-x-auto pb-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-2xl font-medium whitespace-nowrap transition-all duration-200 ${
                  selectedCategory === category
                    ? 'bg-primary-500 text-white shadow-glow'
                    : 'bg-white text-gray-600 shadow-soft hover:bg-primary-50 hover:text-primary'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div> */}
        
        {/* Featured Event */}
        {filteredEvents.filter(e => e.featured).length > 0 && (
          <div className="px-6 mb-6">
            {/* <h2 className="text-lg font-semibold text-gray-800 mb-4">Event Unggulan</h2> */}
            {filteredEvents.filter(e => e.featured).map((event) => (
              <div key={event.id} className="bg-gradient-secondary rounded-3xl p-6 text-white relative overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
                
                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <span className="bg-white/20 text-white px-3 py-1 rounded-full text-xs font-medium">Featured</span>
                    </div>
                    <div className="text-right">
                      <p className="text-white/80 text-sm">{event.date}</p>
                      <p className="text-white/80 text-sm">{event.time}</p>
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold mb-2">{event.title}</h3>
                  <p className="text-white/90 mb-4">{event.description}</p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 text-sm">
                                      <span><i className="fas fa-map-marker-alt mr-1"></i> {event.location}</span>
                <span><i className="fas fa-users mr-1"></i> {event.participants} peserta</span>
                    </div>
                    <a 
                      href={`/events/${event.id}`} 
                      className="bg-white text-secondary border border-white hover:bg-gray-100 px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200"
                    >
                      Daftar
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
        
        {/* All Events */}
        <div className="px-6 mb-7">
          {/* <h2 className="text-lg font-semibold text-gray-800 mb-4">Semua Event</h2> */}
          <div className="space-y-4">
            {filteredEvents.filter(e => !e.featured).map((event) => (
              <div key={event.id} className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow duration-200">
                <div className="space-y-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold text-gray-800">{event.title}</h3>
                      <p className="text-sm text-gray">{event.description}</p>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      event.category === 'Kajian' ? 'bg-primary-100 text-primary' :
                      event.category === 'Workshop' ? 'bg-secondary-100 text-secondary' :
                      event.category === 'Seminar' ? 'bg-accent-100 text-accent-600' :
                      'bg-gray-100 text-gray-600'
                    }`}>
                      {event.category}
                    </span>
                  </div>
                  
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <span><i className="fas fa-calendar mr-1"></i> {event.date}</span>
                    <span><i className="fas fa-clock mr-1"></i> {event.time}</span>
                  </div>
                  
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <span><i className="fas fa-map-marker-alt mr-1"></i> {event.location}</span>
                    <span><i className="fas fa-users mr-1"></i> {event.participants} peserta</span>
                  </div>
                  
                  <div className="flex space-x-2">
                    <a href={`/events/${event.id}`} className="flex-1 bg-white text-primary border-2 border-primary-500 px-4 py-2 rounded-xl font-medium hover:bg-primary-50 transition-all duration-200 text-center">
                      Detail
                    </a>
                    <a href={`/events/${event.id}/register`} className="flex-1 bg-gradient-secondary text-white px-4 py-2 rounded-xl font-medium hover:bg-secondary transition-all duration-200 text-center">
                      Daftar
                    </a>
                  </div>
                                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
