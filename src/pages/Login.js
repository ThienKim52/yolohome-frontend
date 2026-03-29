import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Wifi, Eye, EyeOff } from 'lucide-react';
import './Login.css';

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    // Simulate network request without a real backend
    setTimeout(() => {
      if (username === 'nguyenvana' && password === '123456') {
        // Mock successful API response
        const mockResponse = {
          username: "nguyenvana",
          fullName: "Nguyễn Văn A"
        };
        localStorage.setItem('user', JSON.stringify(mockResponse));
        navigate('/dashboard');
      } else {
        // Mock error API response
        setError('Sai tên đăng nhập hoặc mật khẩu!');
      }
      setIsLoading(false);
    }, 1000); // 1 second delay to simulate loading
  };

  return (
    <div className="login-container">
      <div className="login-card">
        
        <div className="login-logo">
          <Wifi size={50} color="#1CD0A0" />
          <h1 className="login-title">YOLO:HOME</h1>
        </div>

        <form className="login-form" onSubmit={handleLogin}>
          {error && <div style={{color: 'red', marginBottom: '15px', textAlign: 'center', fontWeight: '500'}}>{error}</div>}
          
          <input 
            type="text" 
            placeholder="Enter your username" 
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          
          <div className="password-input-container">
            <input 
              type={showPassword ? "text" : "password"} 
              placeholder="Enter your password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button 
              type="button" 
              className="eye-icon"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff size={20} color="#1CD0A0" /> : <Eye size={20} color="#1CD0A0" />}
            </button>
          </div>

          <div className="forgot-password">
            <a href="#forgot" onClick={(e) => e.preventDefault()}>Forgot Password?</a>
          </div>

          <button type="submit" className="btn-primary" style={{textAlign: 'center', textDecoration: 'none', display: 'block'}} disabled={isLoading}>
            {isLoading ? 'Loading...' : 'Login'}
          </button>
        </form>

      </div>
    </div>
  );
};

export default Login;
