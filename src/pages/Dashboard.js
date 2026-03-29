import React from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import './Dashboard.css';

const dataTemp = [
  { name: 'Jan', value: 30 }, { name: 'Feb', value: 42 }, { name: 'Mar', value: 38 },
  { name: 'Apr', value: 40 }, { name: 'May', value: 35 }, { name: 'Jun', value: 35 },
  { name: 'Jul', value: 36 }, { name: 'Aug', value: 36 }, { name: 'Sep', value: 35 },
  { name: 'Oct', value: 32 }, { name: 'Nov', value: 30 },
];

const dataHumid = [
  { name: 'Jan', value: 60 }, { name: 'Feb', value: 80 }, { name: 'Mar', value: 75 },
  { name: 'Apr', value: 78 }, { name: 'May', value: 75 }, { name: 'Jun', value: 85 },
  { name: 'Jul', value: 72 }, { name: 'Aug', value: 74 }, { name: 'Sep', value: 70 },
  { name: 'Oct', value: 60 }, { name: 'Nov', value: 58 },
];

const dataLight = [
  { name: 'Jan', value: 60 }, { name: 'Feb', value: 80 }, { name: 'Mar', value: 75 },
  { name: 'Apr', value: 78 }, { name: 'May', value: 75 }, { name: 'Jun', value: 85 },
  { name: 'Jul', value: 72 }, { name: 'Aug', value: 74 }, { name: 'Sep', value: 70 },
  { name: 'Oct', value: 60 }, { name: 'Nov', value: 58 },
];

const Dashboard = () => {
  return (
    <div className="dashboard-page">
      <header className="page-header">
        <h1>Dashboard</h1>
      </header>

      <div className="dashboard-content">
        <div className="charts-column">
          
          <div className="chart-card" style={{backgroundColor: '#FPFBED'}}>
            <div className="chart-title">
               <span style={{color: '#E06C00', fontSize: '24px', marginRight: '10px'}}>🌡️</span>
               Temperature
            </div>
            <div className="chart-wrapper">
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={dataTemp}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} domain={[20, 60]} />
                  <Tooltip />
                  <Line type="monotone" dataKey="value" stroke="#E06C00" strokeWidth={3} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="chart-card" style={{backgroundColor: '#E1F3FE'}}>
            <div className="chart-title">
               <span style={{color: '#343BFF', fontSize: '24px', marginRight: '10px'}}>💧</span>
               Humidity
            </div>
            <div className="chart-wrapper">
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={dataHumid}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} domain={[40, 100]} />
                  <Tooltip />
                  <Line type="monotone" dataKey="value" stroke="#343BFF" strokeWidth={3} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="chart-card" style={{backgroundColor: '#DEFFDB'}}>
            <div className="chart-title">
               <span style={{color: '#DEFFDB', fontSize: '24px', marginRight: '10px'}}>💡</span>
               Light Intensity
            </div>
            <div className="chart-wrapper">
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={dataLight}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} domain={[40, 100]} />
                  <Tooltip />
                  <Line type="monotone" dataKey="value" stroke="#41BCFF" strokeWidth={3} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>

        <div className="summary-column">
          <div className="summary-card">
            <h3>Thông tin chung</h3>
            
            <div className="summary-row">
              <div className="summary-item">
                <span className="summary-val" style={{color: '#E63946'}}>31°</span>
                <span className="summary-label">Nhiệt độ</span>
              </div>
              <div className="summary-item">
                <span className="summary-val" style={{color: '#3ABCEE'}}>6%</span>
                <span className="summary-label">Độ ẩm</span>
              </div>
            </div>

            <div className="summary-item mt-4">
              <span className="summary-val" style={{color: '#E06C00'}}>334 <span style={{fontSize: '18px'}}>lux</span></span>
              <span className="summary-label">Ánh sáng</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
