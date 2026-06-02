const express = require('express');

const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Task = require('./models/Task');
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

const corsOptions = {
    origin: 'http://localhost:5173', 
    optionsSuccessStatus: 200
};
const cors = require('cors');

app.use(cors(corsOptions));
app.use(express.json());

mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log('MongoDB connected'))
.catch((err) => console.error('MongoDB connection error:', err));

app.get('/api/test', (req, res) => {
  res.json({ message: 'API is working!' });
});
app.use('/api/tasks', TaskRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
