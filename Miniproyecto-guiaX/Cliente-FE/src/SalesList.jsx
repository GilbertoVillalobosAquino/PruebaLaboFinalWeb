import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "./utils/api.js";
import "./styles/SalesList.css";

const SalesList = () => {
  const [sales, setSales] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [filteredSales, setFilteredSales] = useState([]);
  const [selectedCustomer, setSelectedCustomer] = useState("");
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

        // Cargar ventas con clientes y lista de clientes
        const [salesResponse, customersResponse] = await Promise.all([
          API.get("/api/sales-with-customers"),
          API.get("/api/customers")
        ]);

        setSales(salesResponse.data);
        setFilteredSales(salesResponse.data);
        setCustomers(customersResponse.data);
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

  // Filtrar ventas cuando cambia el cliente seleccionado
  useEffect(() => {
    if (selectedCustomer === "") {
      setFilteredSales(sales);
    } else {
      const filtered = sales.filter(
        sale => sale.customer_name === customers.find(c => c.id === parseInt(selectedCustomer))?.name
      );
      setFilteredSales(filtered);
    }
  }, [selectedCustomer, sales, customers]);

  // Calcular el total de ventas
  const calculateTotal = () => {
    return filteredSales.reduce((sum, sale) => sum + parseFloat(sale.amount), 0);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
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
    <div className="sales-list-container">
      <div className="sales-list-header">
        <h1>Listado de Ventas</h1>
        <div className="sales-list-buttons">
          <button onClick={() => navigate("/create-sale")} className="btn-customers">
            Nueva Venta
          </button>
          <button onClick={() => navigate("/customers")} className="btn-customers">
            Ver Clientes
          </button>
          <button onClick={() => navigate("/sales-by-customer")} className="btn-sales-simple">
            Ventas por Cliente
          </button>
          <button onClick={handleLogout} className="btn-logout">
            Cerrar Sesión
          </button>
        </div>
      </div>

      {/* Filtro por cliente */}
      <div className="filter-container">
        <label>Filtrar por Cliente:</label>
        <select
          value={selectedCustomer}
          onChange={(e) => setSelectedCustomer(e.target.value)}
          className="filter-select"
        >
          <option value="">Todos los clientes</option>
          {customers.map(customer => (
            <option key={customer.id} value={customer.id}>
              {customer.name} (ID: {customer.id})
            </option>
          ))}
        </select>
      </div>

      {filteredSales.length === 0 ? (
        <p>No hay ventas para mostrar.</p>
      ) : (
        <>
          <table className="sales-table">
            <thead>
              <tr>
                <th>ID Venta</th>
                <th>Monto</th>
                <th>Fecha</th>
                <th>Cliente</th>
              </tr>
            </thead>
            <tbody>
              {filteredSales.map((sale) => (
                <tr key={sale.id}>
                  <td>{sale.id}</td>
                  <td className="amount-cell">
                    ${parseFloat(sale.amount).toFixed(2)}
                  </td>
                  <td>
                    {new Date(sale.created_at).toLocaleDateString('es-ES', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </td>
                  <td>{sale.customer_name}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Total de ventas */}
          <div className="total-container">
            <div>
              <p className="total-count">
                <strong>Número de ventas:</strong> {filteredSales.length}
              </p>
            </div>
            <div>
              <p className="total-amount">
                TOTAL DE VENTAS: ${calculateTotal().toFixed(2)}
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default SalesList;