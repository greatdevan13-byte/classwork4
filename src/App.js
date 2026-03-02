import React, { useState, useEffect } from "react";

function App() {
  const [user, setUser] = useState("Guest");

  useEffect(() => {
    if (user !== "Guest") {
      console.log("User changed to " + user);
    }
  }, [user]);

  function handleClick() {
    setUser("Alice");
  }

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <div className="card shadow p-4 text-center" style={{ width: "350px" }}>
        
        <h2 className="mb-4">
          Welcome, <span className="text-primary">{user}</span>!
        </h2>

        <button 
          className="btn btn-primary"
          onClick={handleClick}
        >
          Login as Alice
        </button>

      </div>
    </div>
  );
}

export default App;