'use client';

import React, { useState, useEffect } from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

export default function Footer() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const partnerLogos = [
    { id: 1, url: '/partner1.png', alt: 'Partner 1' },
    { id: 2, url: '/partner2.png', alt: 'Partner 2' },
    { id: 3, url: '/partner3.png', alt: 'Partner 3' },
    { id: 4, url: '/partner4.png', alt: 'Partner 4' },
    { id: 5, url: '/partner5.png', alt: 'Partner 5' },
    { id: 6, url: '/partner6.png', alt: 'Partner 6' },
    { id: 7, url: '/partner7.png', alt: 'Partner 7' },
    { id: 8, url: '/partner8.png', alt: 'Partner 8' },
  ];

  const sliderSettings = {
    dots: false,
    infinite: true,
    speed: 3000,
    autoplay: true,
    autoplaySpeed: 0,
    cssEase: 'linear',
    slidesToShow: 4,
    slidesToScroll: 1,
    pauseOnHover: false,
    arrows: false,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
        }
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
        }
      }
    ]
  };

  return (
    <footer className="bg-blue-900 text-white py-16">
      <div className="container mx-auto px-4">
        {/* Partner Section */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4 text-white">Doi Tac Cua Chung Toi</h2>
            <p className="text-blue-100 text-lg">Nhung doi tac tin cay da dong hanh cung Bao Long Scrap</p>
          </div>
          
          <div className="relative bg-slate-700/40 rounded-3xl p-8 backdrop-blur-sm">
            <Slider {...sliderSettings}>
              {partnerLogos.map((partner) => (
                <div key={partner.id} className="px-3">
                  <div className={`bg-white rounded-2xl p-6 h-32 flex items-center justify-center shadow-lg border border-gray-100 transition-all duration-300 hover:scale-105 hover:shadow-xl ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>
                    <img
                      src={partner.url}
                      alt={partner.alt}
                      className="max-w-full max-h-full object-contain grayscale hover:grayscale-0 transition-all duration-300"
                    />
                  </div>
                </div>
              ))}
            </Slider>
          </div>
        </div>

        {/* ISO Certifications */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4 text-white">Chung Nhan ISO</h2>
            <p className="text-blue-100 text-lg">Cam ket chat luong va tieu chuan quoc te</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className={`bg-white rounded-2xl p-8 text-center shadow-lg border border-gray-100 transition-all duration-300 hover:scale-105 hover:shadow-xl ${isVisible ? 'animate-fade-in-delay-1' : 'opacity-0'}`}>
              <div className="text-4xl mb-4 text-yellow-500">*</div>
              <h3 className="text-xl font-bold text-blue-900 mb-2">ISO 9001:2015</h3>
              <p className="text-gray-600">He thong quan ly chat luong</p>
            </div>
            
            <div className={`bg-white rounded-2xl p-8 text-center shadow-lg border border-gray-100 transition-all duration-300 hover:scale-105 hover:shadow-xl ${isVisible ? 'animate-fade-in-delay-2' : 'opacity-0'}`}>
              <div className="text-4xl mb-4 text-green-500">O</div>
              <h3 className="text-xl font-bold text-blue-900 mb-2">ISO 14001:2015</h3>
              <p className="text-gray-600">He thong quan ly moi truong</p>
            </div>
          </div>
        </div>

        {/* Company Info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div>
            <h3 className="text-xl font-bold mb-6 text-white">Lien He</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">+</span>
                </div>
                <span className="text-blue-100">123 Duong ABC, Quan XYZ, TP.HCM</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">P</span>
                </div>
                <span className="text-blue-100">+84 123 456 789</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">@</span>
                </div>
                <span className="text-blue-100">info@baolongscrap.vn</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">T</span>
                </div>
                <span className="text-blue-100">T2-T6: 8:00 - 17:00</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-6 text-white">Dich Vu</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-blue-100 hover:text-white transition-colors">Thu mua phe lieu</a></li>
              <li><a href="#" className="text-blue-100 hover:text-white transition-colors">Tieu huy tai lieu</a></li>
              <li><a href="#" className="text-blue-100 hover:text-white transition-colors">Xu ly chat thai</a></li>
              <li><a href="#" className="text-blue-100 hover:text-white transition-colors">Tu van moi truong</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-6 text-white">Theo Doi Chung Toi</h3>
            <div className="flex space-x-4">
              <a href="#" className="bg-blue-700 hover:bg-blue-600 p-3 rounded-full transition-colors">
                <span className="text-white font-bold">f</span>
              </a>
              <a href="#" className="bg-blue-700 hover:bg-blue-600 p-3 rounded-full transition-colors">
                <span className="text-white font-bold">t</span>
              </a>
              <a href="#" className="bg-blue-700 hover:bg-blue-600 p-3 rounded-full transition-colors">
                <span className="text-white font-bold">yt</span>
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-blue-700 pt-8 text-center">
          <p className="text-blue-100">© 2024 Bao Long Scrap. Tat ca quyen duoc bao luu.</p>
        </div>
      </div>
    </footer>
  );
}
