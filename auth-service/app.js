const express = require("express");
const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());

// Ruta de salud
app.get("/health", (req, res) => {
  res.json({ 
    status: "OK", 
    service: "auth-service",
    timestamp: new Date().toISOString(),
    message: "TecmiFuture Auth Service funcionando"
  });
});

// Ruta principal
app.get("/", (req, res) => {
  res.json({ 
    message: "Bienvenido a TecmiFuture Auth Service",
    version: "1.0.0",
    endpoints: ["/health", "/api/auth/register", "/api/auth/login"]
  });
});

// Ruta de registro (placeholder)
app.post("/api/auth/register", (req, res) => {
  res.json({ 
    message: "Registro de usuario - Funcionalidad en desarrollo",
    status: "success"
  });
});

// Ruta de login (placeholder)
app.post("/api/auth/login", (req, res) => {
  res.json({ 
    message: "Login de usuario - Funcionalidad en desarrollo", 
    status: "success"
  });
});

app.listen(PORT, () => {
  console.log("1. TecmiFuture Auth Service iniciado");
  console.log(`2. Puerto: ${PORT}`);
  console.log(`3. Health check: http://localhost:${PORT}/health`);
  console.log(`4. Página principal: http://localhost:${PORT}/`);
});
