import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "./utils/api.js";
import "./styles/CustomerList.css";

const CustomerList = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCustomers = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          navigate("/login");
          return;
        }

        const response = await API.get("/api/customers");
        setCustomers(response.data);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching customers:", err);
        if (err.response?.status === 401 || err.response?.status === 403) {
          localStorage.removeItem("token");
          navigate("/login");
        } else {
          setError("Error al cargar los clientes");
          setLoading(false);
        }
      }
    };

    fetchCustomers();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  if (loading) {
    return (
      <div className="loading-container">
        <h2>Cargando clientes...</h2>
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
    <div className="customer-list-container">
      <div className="customer-list-header">
        <h1>Listado de Clientes</h1>
        <div className="customer-list-buttons">
          <button onClick={() => navigate("/sales")} className="btn-sales">
            Ver Ventas
          </button>
          <button onClick={() => navigate("/sales-by-customer")} className="btn-sales-detailed">
            Ventas por Cliente
          </button>
          <button onClick={handleLogout} className="btn-logout">
            Cerrar Sesión
          </button>
        </div>
      </div>

      {customers.length === 0 ? (
        <p>No hay clientes registrados.</p>
      ) : (
        <table className="customer-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Dirección</th>
              <th>Teléfono</th>
              <th>Código</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((customer) => (
              <tr key={customer.id}>
                <td>{customer.id}</td>
                <td>{customer.name}</td>
                <td>{customer.address}</td>
                <td>{customer.phone}</td>
                <td>{customer.code}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <div className="customer-summary">
        <p>
          Total de clientes: <strong>{customers.length}</strong>
        </p>
      </div>
    </div>
  );
};

export default CustomerList;