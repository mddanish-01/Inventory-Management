import "./App.css";
import { useState, useEffect } from "react";

function App() {
  const [count, setCount] = useState(0);
  const [products, setProducts] = useState([]);

  useEffect(() => {

    fetch("http://127.0.0.1:3000/api/products")

    .then((response) => {
      return response.json();
    })

    .then((data) => {
      setProducts(data.products);
      console.log(data.products);
    })

    .catch((error) => {
      console.log("Error:", error);
    });
  }, []);
  return (
    <div className="app">
      <aside className="sidebar">
        <h2>Stockify</h2>
        
        <nav>
          <a href="#" className="active">Dashboard</a>
          <a href="#">Products</a>
          <a href="#">Orders</a>
          <a href="#">Analytics</a>
          <a href="#">Settings</a>
        </nav>
      </aside>

      <main className="main-content">
        <header className="navbar">
          <h2>Dashboard</h2>
          <div className="profile">Admin</div>
        </header>

        <section className="dashboard">
          <h1>Welcome Back!</h1>
          <p>Here's what's happening with your inventory today.</p>

          <div className="stats">
            <div className="stat-card">
              <h3>Total Products</h3>
              <h2>Total Products: {products.length}</h2>
            </div>

            <div className="stat-card">
              <h3>Total Orders</h3>
              <h2>0</h2>
            </div>

            <div className="stat-card">
              <h3>Low Stock</h3>
              <h2>₹0</h2>
            </div>

            <div className="stat-card">
              <h3>Total Revenue</h3>
              <h2>₹0</h2>
            </div>
          </div>  
        </section>
      </main>  
    </div>
  );
}

export default App;