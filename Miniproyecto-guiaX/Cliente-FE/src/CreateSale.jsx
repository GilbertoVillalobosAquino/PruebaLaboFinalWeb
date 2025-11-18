import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "./utils/api.js";
import "./styles/CreateSale.css";

const CreateSale = () => {
  const [amount, setAmount] = useState("");
  const [idCustomer, setIdCustomer] = useState("");
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState("");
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccessMessage("");

    try {
      const response = await API.post("/api/sales", {
        amount: parseFloat(amount),
        id_customer: parseInt(idCustomer)
      });

      setSuccessMessage(response.data.message);
      setAmount("");
      setIdCustomer("");

      // Redirigir después de 2 segundos
      setTimeout(() => {
        navigate("/sales");
      }, 2000);

    } catch (err) {
      console.error("Error creating sale:", err);
      setError(err.response?.data?.message || "Error al crear la venta");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  if (loading) {
    return (
      <div className="loading-container">
        <h2>Cargando...</h2>
      </div>
    );
  }

  return (
    <div className="create-sale-container">
      <div className="create-sale-header">
        <h1>Registrar Nueva Venta</h1>
        <div className="create-sale-buttons">
          <button onClick={() => navigate("/customers")} className="btn-customers">
            Ver Clientes
          </button>
          <button onClick={() => navigate("/sales")} className="btn-sales">
            Ver Ventas
          </button>
          <button onClick={handleLogout} className="btn-logout">
            Cerrar Sesión
          </button>
        </div>
      </div>

      <div className="form-container">
        <form onSubmit={handleSubmit} className="sale-form">
          <div className="form-group">
            <label htmlFor="amount">Monto de la Venta:</label>
            <input
              type="number"
              id="amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Ingrese el monto"
              step="0.01"
              min="0.01"
              required
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="customer">Cliente:</label>
            <select
              id="customer"
              value={idCustomer}
              onChange={(e) => setIdCustomer(e.target.value)}
              required
              className="form-select"
            >
              <option value="">Seleccione un cliente</option>
              {customers.map(customer => (
                <option key={customer.id} value={customer.id}>
                  {customer.name} - {customer.email || customer.code}
                </option>
              ))}
            </select>
          </div>

          {error && (
            <div className="error-message">
              {error}
            </div>
          )}

          {successMessage && (
            <div className="success-message">
              {successMessage}
            </div>
          )}

          <div className="form-actions">
            <button type="submit" className="btn-submit">
              Registrar Venta
            </button>
            <button 
              type="button" 
              onClick={() => navigate("/sales")} 
              className="btn-cancel"
            >
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateSale;