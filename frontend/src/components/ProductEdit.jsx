import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const ProductEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState({ name: '', price: '', description: '' });

  useEffect(() => {
    axios.get(`http://localhost:5000/api/products/${id}`).then(res => setItem(res.data));
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:5000/api/products/${id}`, item);
      alert("Cập nhật thành công!");
      navigate('/');
    } catch (err) {
      alert("Lỗi khi cập nhật.");
    }
  };

  return (
    <div className="main-wrapper">
      <div className="product-container" style={{ maxWidth: '600px' }}>
        <div className="header-section text-center">
          <h2>SỬA THÔNG TIN SET QUÀ</h2>
        </div>
        <div className="p-5">
          <form onSubmit={handleUpdate}>
            <div className="mb-4">
              <label className="form-label">Tên sản phẩm</label>
              <input type="text" className="custom-input" value={item.name}
                onChange={e => setItem({...item, name: e.target.value})} required />
            </div>
            <div className="mb-4">
              <label className="form-label">Giá (VNĐ)</label>
              <input type="number" className="custom-input" value={item.price}
                onChange={e => setItem({...item, price: e.target.value})} required />
            </div>
            <div className="mb-4">
              <label className="form-label">Mô tả chi tiết</label>
              <textarea className="custom-input" rows="4" value={item.description}
                onChange={e => setItem({...item, description: e.target.value})} required></textarea>
            </div>
            <div className="d-flex gap-3 mt-4">
              <button type="submit" className="btn-add-gift flex-grow-1" style={{marginTop: 0}}>SỬA</button>
              <button type="button" onClick={() => navigate('/')} className="btn-action btn-edit flex-grow-1 text-center">TRỞ LẠI</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProductEdit;