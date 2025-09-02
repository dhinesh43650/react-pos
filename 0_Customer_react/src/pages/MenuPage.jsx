import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./MenuPage.css";

const API_URL = process.env.REACT_APP_API_URL;

export default function MenuPage() {
  const { tableId } = useParams();
  const navigate = useNavigate();

  const [menu, setMenu] = useState([]);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_URL}/products`)
      .then(res => res.json())
      .then(data => setMenu(data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        return [...prev, { ...product, quantity: 1 }];
      }
    });
  };

  const increment = (id) => {
    setCart(prev => prev.map(item => item.id === id ? { ...item, quantity: item.quantity + 1 } : item));
  };

  const decrement = (id) => {
    setCart(prev => prev
      .map(item => item.id === id ? { ...item, quantity: item.quantity - 1 } : item)
      .filter(item => item.quantity > 0)
    );
  };

  const placeOrder = async () => {
    if (cart.length === 0) return;

    const payload = {
      table_id: tableId,
      items: cart.map(item => ({ product_id: item.id, quantity: item.quantity }))
    };

    try {
      const res = await fetch(`${API_URL}/orders`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        alert("Order placed successfully!");
        setCart([]);
        navigate(`/orders/${tableId}`);
      } else {
        alert("Failed to place order");
      }
    } catch (err) {
      console.error(err);
      alert("Error placing order");
    }
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="menu-page">
      <header className="menu-header">
        <h1>Food Menu</h1>
        <span>Table {tableId}</span>
      </header>

      {loading ? <p>Loading menu...</p> : (
        <div className="menu-grid">
          {menu.map(product => (
            <div key={product.id} className="menu-card">
              {product.image && <img src={`${API_URL}/storage/${product.image}`} alt={product.name} className="menu-image" />}
              <p className="menu-name"><strong>{product.name}</strong></p>
              <p className="menu-price">₹{product.price}</p>
              <button onClick={() => addToCart(product)} className="add-btn">Add to Cart</button>
            </div>
          ))}
        </div>
      )}

      <div className="cart-container">
        <h3>🛒 Cart</h3>
        {cart.length === 0 ? <p>No items in cart</p> : (
          <ul>
            {cart.map(item => (
              <li key={item.id} className="cart-item">
                <span>{item.name}</span>
                <div className="qty-controls">
                  <button onClick={() => decrement(item.id)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => increment(item.id)}>+</button>
                </div>
                <span>₹{item.price * item.quantity}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {cart.length > 0 && (
        <div className="total-bar">
          <p><strong>Total: ₹{total}</strong></p>
          <button onClick={placeOrder} className="place-order-btn">Place Order</button>
        </div>
      )}
    </div>
  );
}
