import "./App.css";
import { useState, useEffect } from "react";

function App() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {

    fetch("https://inventory-management-hsds.onrender.com/api/products")

    .then((response) => {
      return response.json();
    })

    .then((data) => {
      setProducts(data.products);
      
    })

    .catch((error) => {
      console.log("Error:", error);
    });
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    const url = editId
    ? `https://inventory-management-hsds.onrender.com/api/products"${editId}`:
    "https://inventory-management-hsds.onrender.com/api/products"; 

    const method = editId ? "PUT" : "POST";
    
    fetch(url, {
      method: method,
      headers: {
        "Content-Type" : "application/json"
      },
      body: JSON.stringify({
        name: name,
        price: price,
        category: category
      })
    })
    .then((response) => {
      return response.json();
    })
    .then((data) => {
      

      if (editId) {
        setProducts(
          products.map((product) =>
          product._id === editId ? data.product : product
        )
        );
      } else {
        setProducts([...products, data.product]);
      }
      setName("");
      setPrice("");
      setCategory("");
      setEditId(null);
    });
  };

  const handleDelete = (id) => {
    fetch(`https://inventory-management-hsds.onrender.com/api/products"${id}`,{
      method: "DELETE"
    })
    .then((response) => {
      return response.json();
    })
    .then((data) => {
      console.log(data);

      setProducts(products.filter((product) => product._id !== id));
    });
  };

  const handleEdit = (product) => {
    setEditId(product._id);
    setName(product.name);
    setPrice(product.price);
    setCategory(product.category);
  };

  const lowStock = products.filter((product) => {
    return product.stock < 5;
  });

  const totalValue = products.reduce((total, product) => {
    return total + product.price * product.stock;
  }, 0);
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
              <h2>{products.length}</h2>
            </div>

            <div className="stat-card">
              <h3>Total Orders</h3>
              <h2>0</h2>
            </div>

            <div className="stat-card">
              <h3>Low Stock</h3>
              <h2>{lowStock.length}</h2>
            </div>

            <div className="stat-card">
              <h3>Inventory Value</h3>
              <h2>₹{totalValue}</h2>
            </div>
          </div>  
        </section>

        <section className="products-section">
          <h2>All Products</h2>

          <input type="text" placeholder="Search Products..." value={search} onChange={(e) => setSearch(e.target.value)}/>

          <table>
            <thead>
              <tr>
                <th>Product Name</th>
                <th>Price</th>
                <th>Category</th>
                <th>Stock</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {products
              .filter((product) => product.name.toLowerCase().includes(search.toLowerCase()) ||
              product.category.toLowerCase().includes(search.toLowerCase())
              )
              .map((product) => {
                return (
                  <tr key={product._id}>
                    <td>{product.name}</td>
                    <td>{product.price}</td>
                    <td>{product.category}</td>
                    <td>{product.stock}</td>
                    <td>
                      <button onClick={() => handleEdit(product)}>Edit</button>
                      <button onClick={() => handleDelete(product._id)}>Delete</button></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </section>

        <section className="add-product-section">
          <h2>Add New Product</h2>

          <form onSubmit={handleSubmit}>
            <input type="text" 
            placeholder="Product Name"
            value={name}
            onChange={(e) =>  setName(e.target.value)}/>
            <input
            type="number"
            placeholder="Product Price"
            value={price}
            onChange = {(e) => setPrice(e.target.value)}/>
            <input type="text"
            placeholder="Product Category"
            value = {category}
            onChange = {(e) => setCategory(e.target.value)}/>

            <button type="submit">{editId ? "Update Product" : "Add Product"}</button>
          </form>

        </section>
      </main>  
    </div>
  );
}

export default App;