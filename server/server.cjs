const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const personasRoutes = require('./routes/personas.cjs'); // ✅ Correcto

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());

app.use('/api/personas', personasRoutes); // ✅ Correcto

app.listen(PORT, () => {
  console.log(`Backend corriendo en http://localhost:${PORT}`);
});