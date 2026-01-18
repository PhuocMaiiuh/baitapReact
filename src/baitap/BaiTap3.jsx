import React, { useState } from 'react';
import Alert from '../components/Alert';
import Button from '../components/Button';

const BaiTap3 = () => {
  // State lưu trữ kiểu alert và nội dung hiển thị
  const [alert, setAlert] = useState({
    type: '',
    message: '',
    visible: false
  });

  const handleShowAlert = (type, message) => {
    setAlert({ type, message, visible: true });
  };

  const handleClose = () => {
    setAlert({ ...alert, visible: false });
  };

  return (
    <div style={{ width: '500px', margin: '0 auto', textAlign: 'center' }}>
      {/* Hiển thị Alert nếu trạng thái visible là true */}
      {alert.visible && (
        <Alert 
          type={alert.type} 
          message={alert.message} 
          onClose={handleClose} 
        />
      )}

      <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginTop: '20px' }}>
        <Button type="success" onClick={() => handleShowAlert('success', 'Chúc mừng! Bạn đã đăng ký thành công.')}>
          Success
        </Button>
        
        <Button type="primary" onClick={() => handleShowAlert('warning', 'Lưu ý: Bạn cần kiểm tra lại email.')}>
          Warning
        </Button>
        
        <Button type="danger" onClick={() => handleShowAlert('error', 'Lỗi: Không thể kết nối tới máy chủ.')}>
          Error
        </Button>
      </div>
    </div>
  );
};

export default BaiTap3;