import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "react-hot-toast";
import { AuthProvider } from "./context/AuthContext";

import App from "./App";
import "./index.css";

const queryClient = new QueryClient();

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
	<AuthProvider>
      <QueryClientProvider client={queryClient}>
        <App />

        <Toaster
          position="top-right"
          reverseOrder={false}
          gutter={8}
          containerStyle={{
            top: 20,
            right: 20,
          }}
          toastOptions={{
            duration: 3000,

            style: {
              background: "#141414",
              color: "#ffffff",
              border: "1px solid #E50914",
              borderRadius: "10px",
              padding: "16px",
              fontSize: "14px",
            },

            success: {
              iconTheme: {
                primary: "#22c55e",
                secondary: "#ffffff",
              },
            },

            error: {
              iconTheme: {
                primary: "#ef4444",
                secondary: "#ffffff",
              },
            },

            loading: {
              iconTheme: {
                primary: "#E50914",
                secondary: "#ffffff",
              },
            },
          }}
      	/>
      </QueryClientProvider>
     </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);
