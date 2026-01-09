import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Routes will be added here

import apiRoutes from './routes/index';

app.get('/', (req, res) => {
    res.send('RAG Eval Backend is running');
});

app.use('/api', apiRoutes);

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
// Restart trigger for Groq env vars
