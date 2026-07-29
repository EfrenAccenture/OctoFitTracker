import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import apiRoutes from './routes/api.js';
import { corsOptions } from './cors.js';
const port = 8000;
const codespaceName = process.env.CODESPACE_NAME;
const apiBaseUrl = codespaceName
    ? `https://${codespaceName}-8000.app.github.dev`
    : `http://localhost:${port}`;
function createApp() {
    const app = express();
    app.use(express.json());
    app.options('*', cors(corsOptions));
    app.use(cors(corsOptions));
    app.use(apiRoutes);
    app.get('/api/health', (_req, res) => {
        res.json({
            status: 'ok',
            message: 'OctoFit Tracker backend is running',
            apiBaseUrl,
        });
    });
    return app;
}
const app = createApp();
async function startServer() {
    await mongoose.connect('mongodb://127.0.0.1:27017/octofit_db');
    console.log('Connected to MongoDB');
    app.listen(port, () => {
        console.log(`Backend listening on port ${port}`);
        console.log(`API base URL: ${apiBaseUrl}`);
    });
}
startServer().catch((error) => {
    console.error('MongoDB connection failed', error);
    process.exit(1);
});
export { app, apiBaseUrl, createApp, startServer };
