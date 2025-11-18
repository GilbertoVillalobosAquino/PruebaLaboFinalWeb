import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "./utils/api.js";
import "./styles/SalesByCustomer.css";

const SalesByCustomer = () => {
  const [salesByCustomer, setSalesByCustomer] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          navigate("/login");
          return;
        }

        // Obtener ventas agrupadas por cliente
        const response = await API.get("/api/sales/report");
        setSalesByCustomer(response.data);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching data:", err);
        if (err.response?.status === 401 || err.response?.status === 403) {
          localStorage.removeItem("token");
          navigate("/login");
        } else {
          setError("Error al cargar los datos");
          setLoading(false);
        }
      }
    };

    fetchData();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  // Calcular el gran total
  const calculateGrandTotal = () => {
    return salesByCustomer.reduce((sum, item) => sum + parseFloat(item.total_sales || 0), 0);
  };

  if (loading) {
    return (
      <div className="loading-container">
        <h2>Cargando datos...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <h2>{error}</h2>
        <button onClick={() => navigate("/login")}>Volver al Login</button>
      </div>
    );
  }

  return (
    <div className="sales-by-customer-container">
      <div className="sales-by-customer-header">
        <h1>Ventas Totales por Cliente</h1>
        <div className="sales-by-customer-buttons">
          <button onClick={() => navigate("/customers")} className="btn-customers">
            Ver Clientes
          </button>
          <button onClick={() => navigate("/sales")} className="btn-sales-simple">
            Ver Ventas
          </button>
          <button onClick={handleLogout} className="btn-logout">
            Cerrar Sesión
          </button>
        </div>
      </div>

      {salesByCustomer.length === 0 ? (
        <p>No hay ventas para mostrar.</p>
      ) : (
        <>
          <table className="sales-by-customer-table">
            <thead>
              <tr>
                <th>Cliente</th>
                <th>Total de Ventas</th>
              </tr>
            </thead>
            <tbody>
              {salesByCustomer.map((item, index) => (
                <tr key={index}>
                  <td>{item.customer_name}</td>
                  <td className="amount-cell">
                    ${parseFloat(item.total_sales || 0).toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Gran total */}
          <div className="grand-total-container">
            <div>
              <p className="total-count">
                <strong>Número de clientes:</strong> {salesByCustomer.length}
              </p>
            </div>
            <div>
              <p className="total-amount">
                GRAN TOTAL: ${calculateGrandTotal().toFixed(2)}
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default SalesByCustomer;