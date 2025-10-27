const ErrorPage = () => {
  return (
    <div
      style={{
        height: "100vh",
        background: "linear-gradient(to bottom, #111, #000)",
        color: "white",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1 style={{ fontSize: "6rem", color: "#ff4d4d", margin: "0" }}>404</h1>
      <h2 style={{ fontSize: "1.8rem", marginTop: "10px" }}>Page Not Found</h2>
      <p style={{ color: "#aaa", marginTop: "5px" }}>
        The page you’re looking for doesn’t exist.
      </p>
      <button
        onClick={() => (window.location.href = "/")}
        style={{
          marginTop: "20px",
          background: "#ff4d4d",
          color: "white",
          border: "none",
          padding: "10px 25px",
          borderRadius: "25px",
          cursor: "pointer",
          fontSize: "1rem",
        }}
      >
        Go Home
      </button>
    </div>
  );
};

export default ErrorPage;
