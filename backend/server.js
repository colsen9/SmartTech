
/*const express = require('express');
const cors = require('cors');
const authRoutes = require('./api/auth');
const app = express();
const port = 3001;

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});*/

const express = require('express');
const app = express();
const cors = require('cors');

const productRoutes = require('./api/products');
const userRoutes = require('./api/users');
const authRoutes = require('./api/auth');

app.use(cors());
app.use(express.json());

app.use('/api/products', productRoutes);
app.use('/api/users', userRoutes);
app.use('/api/auth', authRoutes);

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
