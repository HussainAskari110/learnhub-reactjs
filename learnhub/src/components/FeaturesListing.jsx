import { useEffect, useState } from "react";

const PRODUCTS_API =
  "https://dummyjson.com/products?limit=4&select=id,title,description,price,category,stock,thumbnail";
const DEVELOPMENT_PRODUCTS_API = PRODUCTS_API.replace(
  "https://dummyjson.com",
  "/api/dummyjson",
);

export function FeaturesListing() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      try {
        const response = await fetch(
          import.meta.env.DEV ? DEVELOPMENT_PRODUCTS_API : PRODUCTS_API,
          {
            signal: controller.signal,
          },
        );

        if (!response.ok) {
          throw new Error(`Product API request failed (${response.status}).`);
        }

        const data = await response.json();

        if (!Array.isArray(data.products) || data.products.length < 4) {
          throw new Error("The product API did not return four products.");
        }

        setProducts(data.products.slice(0, 4));
      } catch (requestError) {
        if (requestError.name !== "AbortError") {
          setError(requestError.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadProducts();

    return () => controller.abort();
  }, []);

  if (loading) {
    return (
      <section
        aria-labelledby="features-listing-title"
        className="rounded-2xl bg-white p-5 text-slate-600 shadow-sm"
        id="features-listing"
      >
        <h2 className="sr-only" id="features-listing-title">
          Live Feature Listing
        </h2>
        Loading live products…
      </section>
    );
  }

  if (error) {
    return (
      <section
        aria-labelledby="features-listing-title"
        className="rounded-2xl border border-red-200 bg-red-50 p-5 text-red-800"
        id="features-listing"
      >
        <h2 className="font-bold" id="features-listing-title">
          Live Feature Listing
        </h2>
        <p className="mt-2" role="alert">
          Could not load live products: {error}
        </p>
      </section>
    );
  }

  if (products.length === 0) {
    return (
      <section
        aria-labelledby="features-listing-title"
        className="rounded-2xl bg-white p-5 text-slate-600 shadow-sm"
        id="features-listing"
      >
        <h2 className="font-bold text-teal-950" id="features-listing-title">
          Live Feature Listing
        </h2>
        <p className="mt-2">The API did not return any products.</p>
      </section>
    );
  }

  const featuredProduct = products[0];
  const subItems = products.slice(1, 3);

  return (
    <section aria-labelledby="features-listing-title" id="features-listing">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2
            className="text-2xl font-bold text-teal-950"
            id="features-listing-title"
          >
            Live Feature Listing
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Four products loaded from DummyJSON over HTTPS.
          </p>
        </div>
        <span className="rounded-full bg-teal-100 px-3 py-1 text-xs font-semibold text-teal-900">
          Live API
        </span>
      </div>

      <article className="rounded-3xl border border-teal-950/10 bg-white p-5 shadow-sm sm:p-7">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-lg font-bold text-teal-950">
            Featured product: {featuredProduct.title}
          </h3>
          <span className="text-sm text-slate-500">
            {featuredProduct.category}
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <article
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
              key={product.id}
            >
              <img
                alt={product.title}
                className="h-40 w-full bg-slate-50 object-contain p-4"
                height="160"
                loading="lazy"
                src={product.thumbnail}
                width="240"
              />
              <div className="p-4">
                <h4 className="font-semibold text-teal-950">
                  {product.title}
                </h4>
                <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-600">
                  {product.description}
                </p>
                <p className="mt-3 text-sm font-bold text-teal-800">
                  ${product.price}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Stock: {product.stock}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-6 border-t border-slate-200 pt-5">
          <h4 className="font-semibold text-teal-950">
            Two related sub-items from the live response
          </h4>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2">
            {subItems.map((item) => (
              <li
                className="rounded-xl bg-teal-50 p-4 text-sm text-teal-950"
                key={`sub-item-${item.id}`}
              >
                <span className="font-semibold">{item.title}</span>
                <span className="ml-2 text-teal-800">${item.price}</span>
              </li>
            ))}
          </ul>
        </div>
      </article>
    </section>
  );
}