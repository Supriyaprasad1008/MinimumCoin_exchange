const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();


const authRoutes = require('./routes/auth');
const coinsRoutes = require('./routes/coins');


const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

 
app.use('/api/auth', authRoutes);
app.use('/api/compute', coinsRoutes);


const PORT = process.env.PORT || 4000;
mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
.then(()=> app.listen(PORT, ()=> console.log('Server running on', PORT)))
.catch(err=> console.error(err));