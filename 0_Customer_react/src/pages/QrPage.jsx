import React from "react";
import { QRCodeCanvas } from "qrcode.react";
import { Link } from "react-router-dom";
import "./QrPage.css";

// Use environment variable or fallback to Vercel URL
const FRONTEND_URL = process.env.REACT_APP_FRONTEND_URL || "https://react-pos-phi.vercel.app";

export default function QrPage() {
  const tables = [1, 2, 3, 4, 5, 6];

  return (
    <div className="qr-container">
      <h2>Restaurant QR Codes</h2>
      <div className="qr-grid">
        {tables.map((id) => {
          const tableURL = `${FRONTEND_URL}/menu/${id}`;

          return (
            <div key={id} className="qr-card">
              <p>Table {id}</p>
              <QRCodeCanvas value={tableURL} size={150} />
              <br />
              <Link to={`/menu/${id}`}>Go to Menu</Link>
              <p className="qr-link">{tableURL}</p> {/* Optional: shows actual URL */}
            </div>
          );
        })}
      </div>
    </div>
  );
}
