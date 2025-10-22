import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';

export default function Navbar() {
  const { items } = useContext(CartContext);
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="p-3 bg-white shadow">
      <div className="max-w-4xl mx-auto flex justify-between">
        <Link to="/">Store</Link>
        <div className="flex items-center gap-4">
          <Link to="/cart">Cart ({items.length})</Link>
          {user ? (
            <>
              <span>{user.username}</span>
              <button onClick={logout}>Logout</button>
            </>
          ) : (
            <Link to="/login">Login</Link>
          )}
        </div>
      </div>
    </nav>
  );
}
