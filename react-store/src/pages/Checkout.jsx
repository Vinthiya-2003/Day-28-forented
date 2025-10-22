import React, { useContext, useState } from 'react';
import { CartContext } from '../context/CartContext';
import api from '../utils/api';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Checkout() {
  const { items, clear, total } = useContext(CartContext);
  const { token } = useContext(AuthContext);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  async function submitOrder() {
    if (!token) return alert('Login required');
    setLoading(true);
    try {
      const payload = {
        items: items.map(i => ({ product_id: i.product.id, quantity: i.quantity }))
      };
      const res = await api.post('/orders/', payload);
      clear();
      navigate(`/order/${res.data.id}`);
    } catch (err) {
      console.error(err);
      alert('Order failed');
    } finally { setLoading(false); }
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Checkout</h1>
      <div>Total: ₹{total()}</div>
      <button onClick={submitOrder} disabled={loading} className="mt-3 px-4 py-2 bg-blue-600 text-white rounded">
        {loading ? 'Placing...' : 'Place Order'}
      </button>
    </div>
  );
}
