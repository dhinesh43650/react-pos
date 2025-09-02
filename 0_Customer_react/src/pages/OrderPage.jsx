import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./OrderPage.css";

const API_URL = process.env.REACT_APP_API_URL;

export default function OrderPage() {
  const { tableId } = useParams();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_URL}/orders?table_id=${tableId}`)
      .then(res => res.json())
      .then(data => setOrders(data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, [tableId]);

  return (
    <div className="order-page-container">
      <h2>Orders for Table {tableId}</h2>

      {loading && <p>Loading orders...</p>}
      {!loading && orders.length === 0 && <p>No orders yet.</p>}

      <div className="orders-grid">
        {orders.map(order => (
          <div key={order.id} className="order-card">
            <p className="order-header">
              Order #{order.id} - <span className={`status ${order.status}`}>{order.status}</span>
            </p>

            <ul className="items-list">
              {order.items.map(item => (
                <li key={item.id}>
                  <span>{item.product?.name} × {item.quantity}</span>
                  <span>₹{item.product?.price * item.quantity}</span>
                </li>
              ))}
            </ul>

            <p className="total">
              Total: ₹{order.items.reduce((sum, item) => sum + item.product?.price * item.quantity, 0)}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
