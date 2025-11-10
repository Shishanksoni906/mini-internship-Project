import { useState } from "react";
import "./App.css";


const App = () => {
  const products = [
    { id: 1, name: "Laptop", price: 999 },
    { id: 2, name: "Phone", price: 599 },
    { id: 3, name: "Headphones", price: 199 },
  ];

  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    const existing = cart.find((item) => item.id === product.id);
    if (existing) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const updateQuantity = (id, change) => {
    setCart(
      cart.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + change) }
          : item
      )
    );
  };

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const totalPrice = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <div style={{ padding: "2rem", fontFamily: "Arial" }}>
      <h1>🛒 Simple Shopping Cart</h1>

      {/* Product List */}
      <h2>Products</h2>
      {products.map((product) => (
        <div
          key={product.id}
          style={{
           backgroundColor:"red",
            border: "1px solid #ddd",
            padding: "10px",
            marginBottom: "10px",
            borderRadius: "8px",
            width: "250px",
           
          }}
        >
          <strong>{product.name}</strong>
          <p>Price: ₹{product.price}</p>
          <button onClick={() => addToCart(product)}>Add to Cart</button>
        </div>
      ))}

      {/* Cart Section */}
      <h2 style={{ marginTop: "30px" }}>🛍️ Cart Items</h2>
      {cart.length === 0 ? (
        <p>No items in the cart.</p>
      ) : (
        cart.map((item) => (
          <div
            key={item.id}
            style={{
              border: "1px solid #ccc",
              padding: "10px",
              marginBottom: "10px",
              borderRadius: "8px",
              width: "300px",
              
            }}
          >
            <strong>{item.name}</strong>
            <p>
              ₹{item.price} * {item.quantity}
            </p>
            <div>
              <button onClick={() => updateQuantity(item.id, -1)}>-</button>
              <button onClick={() => updateQuantity(item.id, 1)}>+</button>
              <button
                onClick={() => removeFromCart(item.id)}
                style={{ marginLeft: "10px", color: "red" }}
              >
                Remove
              </button>
            </div>
          </div>
        ))
      )}

      {/* Cart Summary */}
      <h2>🧾 Cart Summary</h2>
      <p>Total Items: {totalItems}</p>
      <p>Total Price: ₹{totalPrice.toFixed(2)}</p>
    </div>
  );
};

export default App;


