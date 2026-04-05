import { Metadata } from 'next';
import ProductCard, { Product } from '@/components/ProductCard';
import FilterBar from '@/components/FilterBar';
import Pagination from '@/components/Pagination';

const LIMIT = 12;
const API_BASE = 'https://api.escuelajs.co/api/v1';

async function getProducts(
  offset = 0,
  limit = LIMIT,
  title?: string,
  category?: string,
  priceMin?: number,
  priceMax?: number
): Promise<Product[]> {
  let url = `${API_BASE}/products?offset=${offset}&limit=${limit}`;

  // Add filters to URL
  if (title) {
    url += `&title=${encodeURIComponent(title)}`;
  }
  if (category) {
    url += `&categoryId=${category}`;
  }
  // Price range filtering is done client-side as API doesn't support it directly
  if (priceMin || priceMax) {
    // Fetch all products and filter locally
    const baseUrl = `${API_BASE}/products?offset=0&limit=200`;
    const res = await fetch(baseUrl);
    let allProducts = await res.json();

    if (priceMin) allProducts = allProducts.filter((p: Product) => p.price >= priceMin);
    if (priceMax) allProducts = allProducts.filter((p: Product) => p.price <= priceMax);

    return allProducts.slice(offset, offset + limit);
  }

  const res = await fetch(url, { next: { revalidate: 60 } });
  return res.json();
}

async function getCategories() {
  const res = await fetch(`${API_BASE}/categories`, { next: { revalidate: 3600 } });
  return res.json();
}

export const metadata: Metadata = {
  title: 'Shop Quality Products Online | E-commerce Store',
  description: 'Browse our curated collection of quality products with advanced filtering by title, category, and price. Fast shipping, secure checkout, and 24/7 customer support.',
  keywords: 'online shopping, buy products, ecommerce store, quality items, affordable prices, shopping online',
  robots: 'index, follow',
  authors: [{ name: 'E-commerce Store' }],
  creator: 'E-commerce Store',
  openGraph: {
    title: 'Shop Quality Products Online | E-commerce Store',
    description: 'Browse our curated collection of quality products with advanced filtering by title, category, and price.',
    type: 'website',
    url: 'https://ecommerce-store.com',
    siteName: 'E-commerce Store',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Shop Quality Products Online | E-commerce Store',
    description: 'Browse our curated collection of quality products',
    creator: '@ecommercestore',
  },
  alternates: {
    canonical: 'https://ecommerce-store.com',
  },
};

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{
    offset?: string;
    title?: string;
    category?: string;
    priceMin?: string;
    priceMax?: string;
  }>;
}) {
  // Await searchParams as it's a Promise in Next.js 15+
  const params = await searchParams;
  
  const offset = Math.max(0, Number(params.offset) || 0);
  const title = params.title || '';
  const category = params.category || '';
  const priceMin = params.priceMin ? Number(params.priceMin) : undefined;
  const priceMax = params.priceMax ? Number(params.priceMax) : undefined;

  // Fetch data
  const [products, categories] = await Promise.all([
    getProducts(offset, LIMIT, title, category, priceMin, priceMax),
    getCategories(),
  ]);

  // Build query string for navigation
  const queryParams = new URLSearchParams();
  if (title) queryParams.set('title', title);
  if (category) queryParams.set('category', category);
  if (priceMin !== undefined) queryParams.set('priceMin', String(priceMin));
  if (priceMax !== undefined) queryParams.set('priceMax', String(priceMax));

  const queryString = queryParams.toString();
  const prevUrl = offset > 0 ? `/?offset=${offset - LIMIT}${queryString ? '&' + queryString : ''}` : null;
  const nextUrl = products.length === LIMIT ? `/?offset=${offset + LIMIT}${queryString ? '&' + queryString : ''}` : null;
  const currentPage = Math.floor(offset / LIMIT) + 1;

  return (
    <main className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Products</h1>
        <p className="text-gray-600">Discover our collection of quality items</p>
      </div>

      {/* Filter Bar */}
      <FilterBar categories={categories} currentFilters={{ title, category, priceMin, priceMax }} />

      {/* Results Summary */}
      <div className="mb-6 text-sm text-gray-600">
        <p>
          Page <span className="font-semibold">{currentPage}</span>
          {title && ` • Searching for "${title}"`}
          {category && ` • Category: ${categories.find((c: any) => c.id === parseInt(category))?.name || category}`}
          {(priceMin !== undefined || priceMax !== undefined) && ` • Price: $${priceMin ?? 0} - $${priceMax ?? '∞'}`}
        </p>
      </div>

      {/* Product Grid */}
      {products.length > 0 ? (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* Pagination Component */}
          <Pagination prevUrl={prevUrl} nextUrl={nextUrl} currentPage={currentPage} />
        </>
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No products found matching your filters.</p>
          <a href="/" className="text-blue-600 hover:underline mt-4 inline-block">
            Clear filters
          </a>
        </div>
      )}
    </main>
  );
}