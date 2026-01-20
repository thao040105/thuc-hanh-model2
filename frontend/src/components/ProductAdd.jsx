import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const ProductAdd = () => {
  const [item, setItem] = useState({ name: '', price: '', description: '' });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/products', item);
      alert("Thêm sản phẩm thành công!");
      navigate('/');
    } catch (err) {
      alert("Lỗi khi thêm sản phẩm.");
    }
  };

  return (
    <div className="main-wrapper">
      <div className="product-container" style={{ maxWidth: '600px' }}>
        <div className="header-section text-center">
          <h2>THÊM SET QUÀ MỚI</h2>
        </div>
        <div className="p-5">
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="form-label">Tên sản phẩm</label>
              <input type="text" className="custom-input" placeholder="Nhập tên set quà..."
                onChange={e => setItem({...item, name: e.target.value})} required />
            </div>
            <div className="mb-4">
              <label className="form-label">Giá (VNĐ)</label>
              <input type="number" className="custom-input" placeholder="Nhập giá..."
                onChange={e => setItem({...item, price: e.target.value})} required />
            </div>
            <div className="mb-4">
              <label className="form-label">Mô tả chi tiết</label>
              <textarea className="custom-input" rows="4" placeholder="Mô tả các món quà..."
                onChange={e => setItem({...item, description: e.target.value})} required></textarea>
            </div>
            <div className="d-flex gap-3 mt-4">
              <button type="submit" className="btn-add-gift flex-grow-1" style={{marginTop: 0}}>THÊM</button>
              <button type="button" onClick={() => navigate('/')} className="btn-action btn-edit flex-grow-1 text-center">TRỞ LẠI</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProductAdd;