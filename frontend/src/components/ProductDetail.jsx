import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:5000/api/products/${id}`)
      .then(res => setProduct(res.data))
      .catch(() => alert("Không tìm thấy sản phẩm!"));
  }, [id]);

  if (!product) return <div className="main-wrapper"><h3>Đang tải dữ liệu...</h3></div>;

  return (
    <div className="main-wrapper">
      <div className="product-container" style={{ maxWidth: '600px' }}>
        <div className="header-section">
          <h2>CHI TIẾT SẢN PHẨM</h2>
        </div>
        <div className="p-5">
          <h1 className="mb-4" style={{ color: '#1b4332' }}>{product.name}</h1>
          <p className="mb-4" style={{ fontSize: '1.25rem', color: '#cf1322', fontWeight: 'bold' }}>
            Giá: {Number(product.price).toLocaleString()} VNĐ
          </p>
          <hr />
          <h5 className="mt-4" style={{ color: '#2d6a4f', fontWeight: 'bold' }}>Mô tả chi tiết:</h5>
          <p className="text-secondary" style={{ lineHeight: '1.8', fontSize: '1.1rem' }}>
            {product.description}
          </p>
          <div className="mt-5 text-center">
            <button onClick={() => navigate('/')} className="btn-add-gift w-100 py-2">
              TRỞ LẠI
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;