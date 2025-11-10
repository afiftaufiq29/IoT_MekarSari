import React, { useState, useEffect } from 'react';
import DataCard from './DataCard';
import BlurBackdrop from './BlurBackdrop';
import './css/Monitoring.css';

// Fungsi untuk menghasilkan nilai dummy (simulasi data sensor)
const generateDummyData = () => {
  const suhu = (Math.random() * (35 - 28) + 28).toFixed(1);
  const kelembabanTanah = Math.floor(Math.random() * (85 - 15) + 15);
  const ketinggianAir = Math.floor(Math.random() * (100 - 1) + 1);
  
  return { suhu, kelembabanTanah, ketinggianAir };
};

const Monitoring = () => {
  const [sensorData, setSensorData] = useState(generateDummyData());
  const [isPumpOn, setIsPumpOn] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selectedSensor, setSelectedSensor] = useState(null);
  const [showModal, setShowModal] = useState(false);

  // useEffect untuk menyimulasikan pembacaan data real-time (setiap 3 detik)
  useEffect(() => {
    const interval = setInterval(() => {
      setSensorData(generateDummyData());
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // Logika Otomatisasi
  useEffect(() => {
    if (sensorData.kelembabanTanah < 30 && !isPumpOn) {
      console.log('OTOMATIS: Kelembaban rendah, menyalakan pompa...');
      handlePumpControl(true, 'Otomatis'); 
    }
    
    if (isPumpOn) {
        const timer = setTimeout(() => {
            console.log('OTOMATIS: Waktu penyiraman habis, mematikan pompa.');
            handlePumpControl(false, 'Otomatis');
        }, 10000);

        return () => clearTimeout(timer);
    }
  }, [sensorData.kelembabanTanah, isPumpOn]);

  // Fungsi untuk mengontrol pompa
  const handlePumpControl = (action, source = 'Manual') => {
    if (loading) return;
    
    setLoading(true);
    setTimeout(() => {
      setIsPumpOn(action);
      setLoading(false);
      console.log(`Kontrol Pompa (${source}): ${action ? 'ON' : 'OFF'}`);
    }, 500);
  };

  // Fungsi untuk menangani klik card sensor
  const handleSensorClick = (sensorType) => {
    const sensorInfo = getSensorInfo(sensorType);
    setSelectedSensor(sensorInfo);
    setShowModal(true);
  };

  // Fungsi untuk menutup modal
  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedSensor(null);
  };
  
  // Fungsi penentuan status dan warna untuk DataCard
  const getStatus = (title, value) => {
      let status = '';
      let color = '';
      let icon = '';
      
      if (title === 'SUHU UDARA') {
          icon = '🌡️';
          if (value > 34) { status = 'Panas Berlebih'; color = '#dc3545'; }
          else if (value < 29) { status = 'Dingin'; color = '#007bff'; }
          else { status = 'Ideal'; color = '#28a745'; }
      } else if (title === 'KELEMBABAN TANAH') {
          icon = '💧';
          if (value < 35) { status = 'Kering! Perlu Air'; color = '#dc3545'; }
          else if (value > 75) { status = 'Terlalu Basah'; color = '#ffc107'; }
          else { status = 'Ideal'; color = '#28a745'; }
      } else if (title === 'KETINGGIAN AIR TANGKI') {
          icon = '🚰';
          if (value < 10) { status = 'Kritis! Segera Isi'; color = '#dc3545'; }
          else if (value > 90) { status = 'Penuh'; color = '#28a745'; }
          else { status = 'Normal'; color = '#007bff'; }
      }
      return { status, color, icon };
  };

  // Fungsi untuk mendapatkan informasi detail sensor
  const getSensorInfo = (sensorType) => {
    const sensors = {
      'SUHU UDARA': {
        title: 'SUHU UDARA',
        value: sensorData.suhu,
        unit: '°C',
        icon: '🌡️',
        status: getStatus('SUHU UDARA', sensorData.suhu),
        details: [
          { label: 'Nilai Saat Ini', value: `${sensorData.suhu} °C` },
          { label: 'Rentang Ideal', value: '29°C - 34°C' },
          { label: 'Status', value: getStatus('SUHU UDARA', sensorData.suhu).status },
          { label: 'Update Terakhir', value: 'Baru saja' }
        ],
        recommendation: getSuhuRecommendation(sensorData.suhu)
      },
      'KELEMBABAN TANAH': {
        title: 'KELEMBABAN TANAH',
        value: sensorData.kelembabanTanah,
        unit: '%',
        icon: '💧',
        status: getStatus('KELEMBABAN TANAH', sensorData.kelembabanTanah),
        details: [
          { label: 'Nilai Saat Ini', value: `${sensorData.kelembabanTanah}%` },
          { label: 'Rentang Ideal', value: '35% - 75%' },
          { label: 'Status', value: getStatus('KELEMBABAN TANAH', sensorData.kelembabanTanah).status },
          { label: 'Update Terakhir', value: 'Baru saja' },
          { label: 'Aksi Pompa', value: isPumpOn ? 'Sedang Menyiram' : 'Siap' }
        ],
        recommendation: getKelembabanRecommendation(sensorData.kelembabanTanah)
      },
      'KETINGGIAN AIR TANGKI': {
        title: 'KETINGGIAN AIR TANGKI',
        value: sensorData.ketinggianAir,
        unit: '%',
        icon: '🚰',
        status: getStatus('KETINGGIAN AIR TANGKI', sensorData.ketinggianAir),
        details: [
          { label: 'Nilai Saat Ini', value: `${sensorData.ketinggianAir}%` },
          { label: 'Status Tangki', value: getStatus('KETINGGIAN AIR TANGKI', sensorData.ketinggianAir).status },
          { label: 'Kapasitas Tersisa', value: `${100 - sensorData.ketinggianAir}%` },
          { label: 'Update Terakhir', value: 'Baru saja' }
        ],
        recommendation: getAirRecommendation(sensorData.ketinggianAir)
      }
    };
    
    return sensors[sensorType];
  };

  // Fungsi rekomendasi berdasarkan nilai sensor
  const getSuhuRecommendation = (suhu) => {
    if (suhu > 34) return 'Suhu terlalu tinggi. Pertimbangkan untuk memberikan naungan atau meningkatkan ventilasi.';
    if (suhu < 29) return 'Suhu terlalu rendah. Pastikan tanaman mendapatkan cukup sinar matahari.';
    return 'Suhu dalam kondisi ideal untuk pertumbuhan tanaman.';
  };

  const getKelembabanRecommendation = (kelembaban) => {
    if (kelembaban < 35) return 'Tanah terlalu kering. Sistem akan otomatis menyiram atau Anda dapat menyalakan pompa manual.';
    if (kelembaban > 75) return 'Tanah terlalu basah. Matikan pompa dan biarkan tanah mengering secara alami.';
    return 'Kelembaban tanah dalam kondisi optimal untuk pertumbuhan tanaman.';
  };

  const getAirRecommendation = (ketinggian) => {
    if (ketinggian < 10) return 'Ketinggian air kritis! Segera isi tangki untuk menghindari kerusakan pompa.';
    if (ketinggian > 90) return 'Tangki hampir penuh. Tidak perlu pengisian dalam waktu dekat.';
    return 'Ketinggian air dalam kondisi normal. Pantau secara berkala.';
  };

  // Mendapatkan status untuk setiap sensor
  const suhuStatus = getStatus('SUHU UDARA', sensorData.suhu);
  const kelembabanStatus = getStatus('KELEMBABAN TANAH', sensorData.kelembabanTanah);
  const airStatus = getStatus('KETINGGIAN AIR TANGKI', sensorData.ketinggianAir);

  return (
    <div className="monitoring-container">
      <div className="monitoring-header">
        <h2>🏠 Dashboard Monitoring Tanaman</h2>
        <p className="last-update">
          Data diperbarui otomatis setiap 3 detik (Simulasi)
        </p>
      </div>

      {/* Area Kontrol Irigasi */}
      <div className="control-section">
        <h3>Kontrol Irigasi</h3>
        
        <div className="pump-status">
          <span className="status-label">Status Pompa:</span>
          <span className={`status-value ${isPumpOn ? 'status-active' : 'status-inactive'}`}>
            {isPumpOn ? 'AKTIF' : 'NONAKTIF'}
          </span>
          <span className="status-description">
            {isPumpOn ? 'Penyiraman sedang berlangsung' : 'Siap menyiram'}
          </span>
        </div>
        
        <div className="pump-control">
          <button 
            className={`pump-button ${isPumpOn ? 'btn-off' : 'btn-on'}`}
            onClick={() => handlePumpControl(!isPumpOn, 'Manual')}
            disabled={loading}
          >
            {loading ? 'Memproses...' : isPumpOn ? 'MATIKAN Pompa Manual' : 'NYALAKAN Pompa Manual'}
          </button>
        </div>
      </div>

      {/* Area Kartu Data Sensor */}
      <div className="sensor-section">
        <h3>Data Sensor</h3>
        <div className="sensor-grid">
          <div onClick={() => handleSensorClick('SUHU UDARA')}>
            <DataCard
              title="SUHU UDARA"
              value={sensorData.suhu}
              unit="°C"
              status={suhuStatus.status}
              color={suhuStatus.color}
              icon={suhuStatus.icon}
            />
          </div>
          <div onClick={() => handleSensorClick('KELEMBABAN TANAH')}>
            <DataCard
              title="KELEMBABAN TANAH"
              value={sensorData.kelembabanTanah}
              unit="%"
              status={kelembabanStatus.status}
              color={kelembabanStatus.color}
              icon={kelembabanStatus.icon}
            />
          </div>
          <div onClick={() => handleSensorClick('KETINGGIAN AIR TANGKI')}>
            <DataCard
              title="KETINGGIAN AIR TANGKI"
              value={sensorData.ketinggianAir}
              unit="%"
              status={airStatus.status}
              color={airStatus.color}
              icon={airStatus.icon}
            />
          </div>
        </div>
      </div>

      {/* Modal untuk Detail Sensor dengan Blur Backdrop */}
      {showModal && selectedSensor && (
        <BlurBackdrop onClose={handleCloseModal}>
          <div className="modal-content">
            <button className="modal-close" onClick={handleCloseModal}>
              ✕
            </button>
            
            <div className="modal-header">
              <div className="modal-icon">{selectedSensor.icon}</div>
              <h2 className="modal-title">{selectedSensor.title}</h2>
              <div className="modal-value">
                {selectedSensor.value}
                <span className="modal-unit">{selectedSensor.unit}</span>
              </div>
              <span 
                className="modal-status" 
                style={{ backgroundColor: selectedSensor.status.color }}
              >
                {selectedSensor.status.status}
              </span>
            </div>

            <div className="modal-details">
              {selectedSensor.details.map((detail, index) => (
                <div key={index} className="detail-item">
                  <span className="detail-label">{detail.label}:</span>
                  <span className="detail-value">{detail.value}</span>
                </div>
              ))}
            </div>

            <div className="recommendation">
              <h4>💡 Rekomendasi</h4>
              <p>{selectedSensor.recommendation}</p>
            </div>
          </div>
        </BlurBackdrop>
      )}
    </div>
  );
};

export default Monitoring;