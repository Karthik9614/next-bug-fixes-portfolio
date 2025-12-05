export default function Home() {
  return (
    <div>
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          background: "blue",
          color: "white",
          width: "100px",
          height: "50px",
        }}
      >
        Navbar
      </div>

      <h1 style={{ fontSize: "80px" }}>Welcome</h1>

      <button
        style={{
          background: "red",
          padding: "5px",
          marginLeft: "300px",
        }}
      >
        Click Me
      </button>
    </div>
  );
}
