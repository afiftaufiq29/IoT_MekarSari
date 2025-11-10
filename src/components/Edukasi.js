// src/components/Edukasi.js
import React, { useState } from 'react';
import edukasiData from '../data/edukasiData.json';
import BlurBackdrop from './BlurBackdrop';
import './css/Edukasi.css';

const Edukasi = () => {
  const [selectedArtikel, setSelectedArtikel] = useState(null);
  const [showModal, setShowModal] = useState(false);

  // Fungsi untuk menangani klik card
  const handleCardClick = (artikel) => {
    setSelectedArtikel(artikel);
    setShowModal(true);
  };

  // Fungsi untuk menutup modal
  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedArtikel(null);
  };

  // Fungsi untuk mencegah event bubbling saat klik tombol video
  const handleVideoClick = (e, url) => {
    e.stopPropagation();
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="edukasi-container">
      <h2>🌱 Pusat Edukasi Pertanian Desa</h2>
      <p>Temukan panduan, tips, dan pengetahuan dasar untuk meningkatkan hasil tanaman Anda.</p>
      
      <div className="artikel-list">
        {edukasiData.map((artikel) => (
          <div 
            key={artikel.id} 
            className="artikel-card"
            onClick={() => handleCardClick(artikel)}
          >
            <span className="kategori-tag">{artikel.kategori}</span>
            <h3>{artikel.judul}</h3>
            <p className="ringkasan">{artikel.ringkasan}</p>
            
            {/* Tampilkan hanya 2 poin pertama di preview */}
            <ul className="konten-list">
              {artikel.konten_lengkap.slice(0, 2).map((poin, index) => (
                <li key={index}>{poin}</li>
              ))}
              {artikel.konten_lengkap.length > 2 && (
                <li style={{ color: '#27ae60', fontStyle: 'italic' }}>
                  ...dan {artikel.konten_lengkap.length - 2} poin lainnya
                </li>
              )}
            </ul>
            
            {/* Container untuk tombol video dengan alignment yang konsisten */}
            <div className="video-link-container">
              {artikel.tautan_video && (
                <button
                  className="video-link"
                  onClick={(e) => handleVideoClick(e, artikel.tautan_video)}
                >
                  <span>🎥</span>
                  Tonton Video Tutorial (YouTube)
                  <span>➡️</span>
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Modal untuk menampilkan detail artikel dengan Blur Backdrop */}
      {showModal && selectedArtikel && (
        <BlurBackdrop onClose={handleCloseModal}>
          <div className="modal-content">
            <button className="modal-close" onClick={handleCloseModal}>
              ✕
            </button>
            
            <span className="modal-kategori">{selectedArtikel.kategori}</span>
            <h2 className="modal-title">{selectedArtikel.judul}</h2>
            <p className="modal-ringkasan">{selectedArtikel.ringkasan}</p>
            
            <div className="modal-konten">
              <ul>
                {selectedArtikel.konten_lengkap.map((poin, index) => (
                  <li key={index}>{poin}</li>
                ))}
              </ul>
            </div>

            {selectedArtikel.tautan_video && (
              <div className="modal-video">
                <button
                  className="video-link"
                  onClick={(e) => handleVideoClick(e, selectedArtikel.tautan_video)}
                >
                  <span>🎥</span>
                  Tonton Video Tutorial Lengkap (YouTube)
                  <span>➡️</span>
                </button>
              </div>
            )}
          </div>
        </BlurBackdrop>
      )}
    </div>
  );
};

export default Edukasi;