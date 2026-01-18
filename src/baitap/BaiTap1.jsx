import ProductCard from '../components/ProductCard';

const BaiTap1 = () => {
  const productData = {
  image: "https://store.storeimages.cdn-apple.com/8756/as-images.apple.com/is/iphone-15-pro-finish-select-202309-6-7inch-naturaltitanium?wid=2500&hei=1440&fmt=p-jpg", 
  name: "iPhone 15 Pro Max",
  price: "29.990.000₫"  
};

  return (
    <div style={{ padding: '50px', display: 'flex', justifyContent: 'center' }}>
      <ProductCard 
        image={productData.image}
        name={productData.name}
        price={productData.price}
      />
    </div>
  );
};

export default BaiTap1;