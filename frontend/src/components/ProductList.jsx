import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const ProductList = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/products');
      setProducts(res.data);
    } catch (err) {
      console.error("Lỗi kết nối:", err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Bạn chắc chắn muốn xoá sản phẩm này?")) {
      try {
        await axios.delete(`http://localhost:5000/api/products/${id}`);
        alert("Đã xoá thành công!");
        fetchProducts();
      } catch (err) {
        alert("Lỗi khi xoá sản phẩm.");
      }
    }
  };

  return (
    <div className="main-wrapper">
      <div className="product-container">
        <div className="header-section">
          <h2>DANH SÁCH SET QUÀ TẶNG</h2>
          <Link to="/add" className="btn-add-gift">
            + THÊM MỚI
          </Link>
        </div>

        <table className="gift-table">
          <thead>
            <tr>
              <th width="5%">#</th>
              <th width="25%">Tên sản phẩm</th>
              <th width="35%">Mô tả chi tiết</th>
              <th width="15%">Giá bán</th>
              <th width="20%" className="text-center">Hành động</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p, index) => (
              <tr key={p.id}>
                <td><strong>{index + 1}</strong></td>
                <td>
                  <Link to={`/product/${p.id}`} className="product-name-link">
                    {p.name}
                  </Link>
                </td>
                <td style={{ color: '#666' }}>{p.description}</td>
                <td style={{ fontWeight: 'bold' }}>
                  {Number(p.price).toLocaleString()} VNĐ
                </td>
                <td>
                  <div className="action-buttons">
                    <Link to={`/edit/${p.id}`} className="btn-action btn-edit">
                      Sửa
                    </Link>
                    <button onClick={() => handleDelete(p.id)} className="btn-action btn-delete">
                      Xoá
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProductList;