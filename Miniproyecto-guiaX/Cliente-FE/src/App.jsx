import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./Login.jsx";
import Protected from "./Protected.jsx";
import CustomerList from "./CustomerList.jsx";
import SalesList from "./SalesList.jsx";
import SalesByCustomer from "./SalesReport.jsx";
import CreateSale from "./CreateSale.jsx";

const App = () => (
  <Router>
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/protected" element={<Protected />} />
      <Route path="/customers" element={<CustomerList />} />
      <Route path="/sales" element={<SalesList />} />
      <Route path="/sales-by-customer" element={<SalesByCustomer />} />
      <Route path="/create-sale" element={<CreateSale />} />
      <Route path="/" element={<Login />} />
    </Routes>
  </Router>
);

export default App;