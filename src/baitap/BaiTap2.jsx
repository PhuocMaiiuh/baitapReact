import Button from '../components/Button';

const BaiTap2 = () => {
  return (
    <div style={{ padding: '20px', display: 'flex', gap: '15px', justifyContent: 'center' }}>
      <Button type="primary">Lưu thay đổi</Button>
      
      <Button type="danger" onClick={() => alert('Đã xóa!')}>
        Xóa dữ liệu
      </Button>
      
      <Button type="success">Hoàn thành</Button>
    </div>
  );
};

export default BaiTap2;