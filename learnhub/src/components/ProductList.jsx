import { useState, useEffect } from 'react';

export function ProductList() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let isMounted = true;

        const fetchProducts = async () => {
            try {
                const response = await fetch('/data-json/products.json');

                if (!response.ok) {
                    throw new Error(`HTTP Error: ${response.status}`);
                }

                const data = await response.json();

                if (isMounted) {
                    setProducts(data.products);
                }

            } catch (err) {
                if (isMounted) {
                    setError(err.message);
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        fetchProducts();

        return () => {
            isMounted = false;
        };

    }, []);

    if (loading) return <p>Loading...</p>;

    if (error) return <p>Error: {error}</p>;

    return (
        <div id="product-list">
            <h2 className="mb-5 text-2xl font-bold text-teal-950">Product List</h2>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {products.map((product) => (
                    <article
                        className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                        key={product.id}
                    >
                        <h3 className="text-lg font-bold text-teal-950">
                            {product.name}
                        </h3>
                        <p className="mt-2 text-sm text-slate-600">
                            Price: ${product.price}
                        </p>
                        <p className="text-sm text-slate-600">
                            Category: {product.category}
                        </p>
                        <p className="text-sm text-slate-600">
                            Stock: {product.stock}
                        </p>

                        {product.sub_items?.length > 0 && (
                            <>
                                <h4 className="mt-4 text-sm font-semibold text-teal-900">
                                    Sub Items:
                                </h4>
                                {product.sub_items.map((item) => (
                                    <div key={item.id}>
                                        <p className="mt-2 text-sm text-slate-600">
                                            {item.name}
                                        </p>
                                        <p className="text-sm text-slate-600">
                                            Price: ${item.price}
                                        </p>
                                        <p className="text-sm text-slate-600">
                                            Stock: {item.stock}
                                        </p>
                                    </div>
                                ))}
                            </>
                        )}
                    </article>
                ))}
            </div>
        </div>
    );
}
