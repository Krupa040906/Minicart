const Navbar = ({ cartCount }) => {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "15px",
        background: "#ff4d6d",
        color: "white",
      }}
    >
      <h2>StyleCart 💖</h2>

      <button>
        Cart 🛒 ({cartCount})
      </button>
    </div>
  );
};

export default Navbar;