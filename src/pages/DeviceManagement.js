import React, { useState, useEffect } from 'react';
import { Wrench, RefreshCw } from 'lucide-react';
import './DeviceManagement.css';

// Using mock static data since there is no backend
const mockDevicesData = [
  { _id: '1', deviceName: 'Fan', status: 'OFF', value: 0 },
  { _id: '2', deviceName: 'Light', status: 'ON', value: 75 },
  { _id: '3', deviceName: 'Servo', status: 'OFF', value: 0 },
  { _id: '4', deviceName: 'Heater', status: 'ON', value: 100 }
];

const DeviceManagement = () => {
  const [devices, setDevices] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadMockDevices = () => {
    setIsLoading(true);
    // Simulate fetching data from API
    setTimeout(() => {
      setDevices(mockDevicesData);
      setIsLoading(false);
    }, 800);
  };

  useEffect(() => {
    loadMockDevices();
  }, []);

  const toggleDevice = (device) => {
    const newStatus = device.status === 'ON' ? 'OFF' : 'ON';
    
    // Optimistic UI update without calling a backend
    setDevices(devices.map(d => d._id === device._id ? { ...d, status: newStatus } : d));
  };

  return (
    <div className="devices-page">
      <header className="page-header" style={{display: 'flex', justifyContent: 'space-between', padding: '0 40px'}}>
        <div style={{width: '24px'}}></div>
        <h1>Quản lý thiết bị</h1>
        <button onClick={loadMockDevices} style={{background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center'}}>
          <RefreshCw size={24} color="#333" className={isLoading ? "spin" : ""} />
        </button>
      </header>
      
      <div className="devices-content">
        <div className="devices-list">
          
          {!isLoading && devices.length === 0 && (
            <div style={{textAlign: 'center', color: '#888'}}>Không có thiết bị nào.</div>
          )}

          {devices.map(device => (
            <div className="device-item" key={device._id}>
              <div className="device-info">
                <div className="device-icon">
                  <Wrench size={20} color="#1CD0A0" />
                </div>
                <span className="device-name">{device.deviceName}</span>
              </div>
              
              <label className="switch">
                <input 
                  type="checkbox" 
                  checked={device.status === 'ON'} 
                  onChange={() => toggleDevice(device)}
                />
                <span className="slider"></span>
              </label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DeviceManagement;
