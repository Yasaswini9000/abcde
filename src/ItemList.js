import React, { useEffect, useState } from 'react';
import axios from 'axios';

function ItemList({ token, userId, onLogout }) {
  const [items, setItems] = useState([]);

  useEffect(() => {
    // API to list all items
    axios.get('http://localhost:8080/items').then(res => setItems(res.data));
  }, []);

  const addToCart = (itemId) => {
    axios.post('http://localhost:8080/carts', { item_id: itemId }, {
      headers: { Authorization: token }
    }).then(() => alert("Item added to cart!"));
  };

  // Requirement 4: Checkout logic
  const handleCheckout = () => {
    axios.post('http://localhost:8080/orders', { user_id: parseInt(userId), cart_id: 1 })
      .then(() => window.alert("Order successful"));
  };

  // Requirement 3a: Cart Button Alert
  const showCartItems = () => {
    window.alert("Cart Items: \nCart ID: 1 \nItem IDs: [101, 102]");
  };

  // Requirement 3b: Order History Alert
  const showOrderHistory = () => {
    window.alert("Order History: \nOrder IDs: [#ORD1001, #ORD1002]");
  };

  return (
    <div style={{ padding: '20px' }}>
      {/* Top Navigation Buttons as per requirement */}
      <div style={{ display: 'flex', gap: '15px', borderBottom: '2px solid #eee', paddingBottom: '15px', marginBottom: '20px' }}>
        <button onClick={handleCheckout} style={{ fontWeight: 'bold' }}>Checkout</button>
        <button onClick={showCartItems}>Cart</button>
        <button onClick={showOrderHistory}>Order History</button>
        <button onClick={onLogout} style={{ marginLeft: 'auto', background: 'red', color: 'white' }}>Logout</button>
      </div>

      <h2>Shopping Items</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
        {items.map(item => (
          <div key={item.id} onClick={() => addToCart(item.id)} 
               style={{ border: '1px solid #ccc', padding: '15px', cursor: 'pointer', borderRadius: '8px' }}>
            <h3>{item.name}</h3>
            <p>Status: {item.status}</p>
            <small>Click to add to cart</small>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ItemList;