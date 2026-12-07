import { app } from '@azure/functions';
import { renderHome, renderProducts } from './views';

app.http('home', {
    methods: ['GET'],
    authLevel: 'anonymous',
    route: '/',
    handler: async () => {
        return {
            status: 200,
            headers: {
                'Content-Type': 'text/html; charset=utf-8'
            },
            body: renderHome()
        };
    }
});

app.http('products', {
    methods: ['GET'],
    authLevel: 'anonymous',
    route: 'products',
    handler: async () => {
        return {
            status: 200,
            headers: {
                'Content-Type': 'text/html; charset=utf-8'
            },
            body: renderProducts()
        };
    }
});
