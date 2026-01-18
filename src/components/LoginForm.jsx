import React, { useState } from 'react';
import './LoginForm.css';

const LoginForm = () => {
  const [formData, setFormData] = useState({ username: '', password: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Đăng nhập với: ${formData.username}`);
  };

  return (
    <div className="login-container">
      <form className="login-box" onSubmit={handleSubmit}>
        <h2>Đăng Nhập</h2>
        
        <div className="input-group">
          <label>Tên đăng nhập</label>
          <input 
            type="text" 
            placeholder="Nhập username..."
            value={formData.username}
            onChange={(e) => setFormData({...formData, username: e.target.value})}
            required
          />
        </div>

        <div className="input-group">
          <label>Mật khẩu</label>
          <input 
            type="password" 
            placeholder="Nhập mật khẩu..."
            value={formData.password}
            onChange={(e) => setFormData({...formData, password: e.target.value})}
            required
          />
        </div>

        <button type="submit" className="login-btn-submit">
          Đăng Nhập
        </button>
      </form>
    </div>
  );
};

export default LoginForm;