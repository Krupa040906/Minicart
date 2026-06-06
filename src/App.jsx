import { useState } from "react";
import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import Footer from "./components/Footer";

function App() {
  const products = [
    {
      id: 1,
      name: "Floral Dress",
      price: 1499,
      image:
        "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=500",
    },
    {
      id: 2,
      name: "Stylish Handbag",
      price: 999,
      image:
        "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500",
    },
    {
      id: 3,
      name: "Luxury Watch",
      price: 2499,
      image:
        "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=500",
    },
    {
      id: 4,
      name: "Gold Necklace",
      price: 1999,
      image:
        "https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=500",
    },
    {
      id: 5,
      name: "High Heels",
      price: 1299,
      image:
        "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500",
    },
    {
      id: 6,
      name: "Makeup Kit",
      price: 899,
      image:
        "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500",
    },
    {
      id: 7,
      name: "Sunglasses",
      price: 799,
      image:
        "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500",
    },
    {
      id: 8,
      name: "Ladies Purse",
      price: 1199,
      image:
        "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?w=500",
    },

    // 👉 NEW 4 PRODUCTS ADDED
    {
      id: 9,
      name: "Perfume Bottle",
      price: 1599,
      image:
        "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=500",
    },
    {
      id: 10,
      name: "Designer Shoes",
      price: 1899,
      image:
       "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
    }
  ];

  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    const existing = cart.find((item) => item.id === product.id);

    if (existing) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  const increaseQty = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id ? { ...item, qty: item.qty + 1 } : item
      )
    );
  };

  const decreaseQty = (id) => {
    setCart(
      cart
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty - 1 } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const removeItem = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <div>
      <Navbar cartCount={cart.length} />

      <h1 style={{ textAlign: "center" }}>
        Welcome to StyleCart 💖
      </h1>

      <ProductList products={products} addToCart={addToCart} />

      <Cart
        cart={cart}
        increaseQty={increaseQty}
        decreaseQty={decreaseQty}
        removeItem={removeItem}
        total={total}
      />

      <Footer />
    </div>
  );
}

export default App;