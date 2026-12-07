
const products = [
    { name: 'Laptop', price: 3499 },
    { name: 'Monitor', price: 899 },
    { name: 'Klawiatura', price: 199 }
];

function layout(title: string, content: string): string {
    return `
        <!DOCTYPE html>
        <html lang="pl">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>${title}</title>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    background: #f5f5f5;
                    margin: 0;
                    padding: 40px 20px;
                }
                main {
                    max-width: 700px;
                    margin: auto;
                    background: white;
                    padding: 30px;
                    border-radius: 12px;
                }
                a {
                    display: inline-block;
                    padding: 12px 20px;
                    background: #2563eb;
                    color: white;
                    text-decoration: none;
                    border-radius: 6px;
                }
                .product {
                    display: flex;
                    justify-content: space-between;
                    padding: 20px 0;
                    border-bottom: 1px solid #ddd;
                }
                footer {
                    margin-top: 30px;
                    color: #777;
                    font-size: 13px;
                }
            </style>
        </head>
        <body>
            <main>
                ${content}
                <footer>DevOps Product Catalog | Kacper Niewiadomski</footer>
            </main>
        </body>
        </html>
    `;
}

export function renderHome(): string {
    return layout('Product Catalog', `
        <h1>Katalog produktów</h1>
        <p>Projekt zaliczeniowy z przedmiotu Cykl życia i narzędzia DevOps.</p>
        <a href="/products">Zobacz produkty</a>
    `);
}

export function renderProducts(): string {
    const items = products.map(product => `
        <div class="product">
            <strong>${product.name}</strong>
            <span>${product.price} zł</span>
        </div>
    `).join('');

    return layout('Lista produktów', `
        <h1>Lista produktów</h1>
        ${items}
        <p><a href="/">Wróć na stronę główną</a></p>
    `);
}
