
import express from 'express';
import { renderHome, renderProducts } from './views';

const app = express();

app.get('/', (_req, res) => {
    res.send(renderHome());
});

app.get('/products', (_req, res) => {
    res.send(renderProducts());
});

export default app;
