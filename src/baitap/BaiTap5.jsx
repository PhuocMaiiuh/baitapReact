import ProductList from '../components/ProductList';

const BaiTap5 = () => {
  const dummyProducts = [
    { id: 1, name: "iPhone 15 Pro", price: "25.000.000₫", image: "https://picsum.photos/id/20/300/200" },
    { id: 2, name: "MacBook Air M2", price: "28.000.000₫", image: "https://picsum.photos/id/21/300/200" },
    { id: 3, name: "iPad Pro M2", price: "20.000.000₫", image: "https://picsum.photos/id/22/300/200" },
    { id: 4, name: "Apple Watch S9", price: "10.000.000₫", image: "https://picsum.photos/id/23/300/200" },
    { id: 5, name: "AirPods Pro 2", price: "5.500.000₫", image: "https://picsum.photos/id/24/300/200" },
    { id: 6, name: "Magic Mouse", price: "2.000.000₫", image: "https://picsum.photos/id/25/300/200" },
  ];

  return (
    <div style={{ width: '100%' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>Danh Sách Sản Phẩm</h2>
      <ProductList products={dummyProducts} />
    </div>
  );
};

export default BaiTap5;