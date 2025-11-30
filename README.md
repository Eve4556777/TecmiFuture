# TecmiFuture 

Plataforma modular basada en microservicios para la gestión de servicios urbanos.

##  Microservicios

- **auth-service** (Puerto: 3001) - Gestión de usuarios y autenticación
- **reports-service** (Puerto: 3002) - Reportes ciudadanos  
- **notifications-service** (Puerto: 3003) - Sistema de notificaciones
- **tourism-service** (Puerto: 3004) - Información turística
- **admin-service** (Puerto: 3005) - Panel administrativo

##  Desarrollado por: Eve4556777

##  Desarrollo

\`\`\`bash
# Instalar dependencias
cd auth-service && npm install

# Ejecutar servicio
npm start

# Probar salud del servicio
curl http://localhost:3001/health
\`\`\`

##  Licencia

MIT License
