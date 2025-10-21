import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import Skeleton from "../src/Skeleton";

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <div style={{ padding: "20px", maxWidth: "600px" }}>
      <h1>Dynamic Skeleton Loader Demo</h1>

      <div style={{ marginBottom: "20px" }}>
        <button
          onClick={() => setLoading(!loading)}
          style={{
            padding: "10px 20px",
            backgroundColor: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          {loading ? "Show Content" : "Show Skeleton"}
        </button>
      </div>

      <Skeleton loading={loading} animation="wave">
        <div
          style={{
            width: "100%",
            height: 60,
            backgroundColor: "#f8f9fa",
            borderRadius: "8px",
            marginBottom: "16px",
          }}
        >
          <h2 style={{ margin: "16px", color: "#333" }}>Card Title</h2>
        </div>

        <div
          style={{
            width: "80%",
            height: 20,
            backgroundColor: "#e9ecef",
            borderRadius: "4px",
            marginBottom: "8px",
          }}
        >
          <p style={{ margin: "8px", color: "#666" }}>
            This is a paragraph with some content
          </p>
        </div>

        <div
          style={{
            width: "60%",
            height: 20,
            backgroundColor: "#e9ecef",
            borderRadius: "4px",
            marginBottom: "16px",
          }}
        >
          <p style={{ margin: "8px", color: "#666" }}>Another paragraph</p>
        </div>

        <div style={{ display: "flex", gap: "10px", marginBottom: "16px" }}>
          <div
            style={{
              width: "100px",
              height: 40,
              backgroundColor: "#007bff",
              borderRadius: "4px",
            }}
          >
            <button
              style={{
                width: "100%",
                height: "100%",
                border: "none",
                background: "transparent",
                color: "white",
              }}
            >
              Button 1
            </button>
          </div>
          <div
            style={{
              width: "120px",
              height: 40,
              backgroundColor: "#6c757d",
              borderRadius: "4px",
            }}
          >
            <button
              style={{
                width: "100%",
                height: "100%",
                border: "none",
                background: "transparent",
                color: "white",
              }}
            >
              Button 2
            </button>
          </div>
        </div>

        <div
          style={{
            width: "100%",
            height: 200,
            backgroundColor: "#f8f9fa",
            borderRadius: "8px",
            border: "1px solid #dee2e6",
          }}
        >
          <div style={{ padding: "16px" }}>
            <h3 style={{ margin: "0 0 12px 0", color: "#333" }}>
              Content Block
            </h3>
            <p style={{ margin: "0 0 8px 0", color: "#666" }}>
              This is a larger content block with more text content.
            </p>
            <p style={{ margin: "0", color: "#666" }}>
              It demonstrates how the skeleton loader adapts to different
              content sizes.
            </p>
          </div>
        </div>
      </Skeleton>
    </div>
  );
}

const root = document.getElementById("root");

if (root) {
  ReactDOM.createRoot(root).render(<App />);
} else {
  console.error("Root element not found!");
}
