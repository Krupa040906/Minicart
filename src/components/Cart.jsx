const Cart = ({
  cart,
  increaseQty,
  decreaseQty,
  removeItem,
  total,
}) => {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Cart 🛒</h2>

      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <>
          {cart.map((item) => (
            <div
              key={item.id}
              style={{
                borderBottom: "1px solid #ddd",
                padding: "10px 0",
              }}
            >
              <h4>{item.name}</h4>

              <p>
                ₹{item.price} × {item.qty}
              </p>

              <button
                onClick={() =>
                  decreaseQty(item.id)
                }
              >
                -
              </button>

              <span
                style={{
                  margin: "0 10px",
                }}
              >
                {item.qty}
              </span>

              <button
                onClick={() =>
                  increaseQty(item.id)
                }
              >
                +
              </button>

              <button
                style={{
                  marginLeft: "10px",
                }}
                onClick={() =>
                  removeItem(item.id)
                }
              >
                Remove
              </button>
            </div>
          ))}

          <h3>Total: ₹{total}</h3>
        </>
      )}
    </div>
  );
};

export default Cart;