import express from 'express';

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    res.json({ message: 'Welcome to the Sweety API' });
});

app.get('/api/health', (req, res) => {
    res.status(200).json({
        status: 'Success',
        message: 'Sweety Backend is running smoothly'
    });
});

export default app;