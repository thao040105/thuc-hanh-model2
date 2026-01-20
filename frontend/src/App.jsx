import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ProductList from './components/ProductList';
import ProductDetail from './components/ProductDetail';
import ProductAdd from './components/ProductAdd';
import ProductEdit from './components/ProductEdit';

function App() {
  return (
    <Router>
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<ProductList />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/add" element={<ProductAdd />} />
          <Route path="/edit/:id" element={<ProductEdit />} />
        </Routes>
      </div>
    </Router>
  );
}
export default App;