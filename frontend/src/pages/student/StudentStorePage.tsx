import { useMemo, useState } from 'react';
import { Heart, ShoppingCart, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { ActionFeedback, PageHeader, SurfaceSection } from '../../components/ui';
import { storeProducts } from '../../data/mockData';

export function StudentStorePage() {
  const navigate = useNavigate();
  const [message, setMessage] = useState('');
  const [category, setCategory] = useState('All');
  const [paymentMode, setPaymentMode] = useState('All');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<'price-asc' | 'price-desc' | 'rating' | 'default'>('default');
  const [cartCount, setCartCount] = useState(0);
  const [wishlist, setWishlist] = useState<Set<string>>(new Set());

  const categories = ['All', ...Array.from(new Set(storeProducts.map((p) => p.category)))];

  const filtered = useMemo(() => {
    let list = storeProducts.filter((p) => {
      const matchCategory = category === 'All' || p.category === category;
      const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.category.toLowerCase().includes(search.toLowerCase());
      return matchCategory && matchSearch;
    });

    if (sortBy === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
    if (sortBy === 'rating') list = [...list].sort((a, b) => b.rating - a.rating);

    return list;
  }, [category, search, sortBy]);

  const addToCart = (productName: string) => {
    setCartCount((prev) => prev + 1);
    setMessage(`${productName} added to cart.`);
  };

  const buyNow = (productName: string) => {
    setMessage(`Proceeding to checkout for ${productName}.`);
    setTimeout(() => navigate('/student/cart'), 800);
  };

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      const next = new Set(prev);
      if (next.has(productId)) {
        next.delete(productId);
        setMessage('Removed from wishlist.');
      } else {
        next.add(productId);
        setMessage('Added to wishlist.');
      }
      return next;
    });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Vibes"
        title="Your personal ecommerce platform"
        description="Browse courses, filter by category, compare prices, and checkout with payment or coin redemption."
        actions={
          <button
            type="button"
            className="relative inline-flex items-center gap-2 rounded-lg border border-grayBorder bg-white px-4 py-2.5 text-sm font-medium text-slate-700"
            onClick={() => navigate('/student/cart')}
          >
            <ShoppingCart className="h-4 w-4" />
            Cart
            {cartCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-rose-500 text-xs font-bold text-white">
                {cartCount}
              </span>
            )}
          </button>
        }
      />

      <ActionFeedback message={message} />

      <div className="grid gap-4 md:grid-cols-4">
        <select className="input-field" value={category} onChange={(e) => setCategory(e.target.value)}>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c === 'All' ? 'Filter by course category' : c}
            </option>
          ))}
        </select>
        <select className="input-field" value={paymentMode} onChange={(e) => setPaymentMode(e.target.value)}>
          <option value="All">Payment mode</option>
          <option value="Full payment">Full payment</option>
          <option value="Redeem coins">Redeem coins</option>
        </select>
        <input
          className="input-field"
          placeholder="Search a course"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select className="input-field" value={sortBy} onChange={(e) => setSortBy(e.target.value as typeof sortBy)}>
          <option value="default">Sort by</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </select>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {filtered.map((product) => (
          <SurfaceSection key={product.id} title={product.name}>
            <div className="space-y-4">
              <img
                src={product.image}
                alt={product.name}
                className="h-40 w-full rounded-lg object-cover"
              />
              <div className="flex items-center justify-between">
                <p className="text-sm text-slate-500">{product.category}</p>
                <div className="flex items-center gap-1 text-sm font-medium text-amber-600">
                  <Star className="h-4 w-4 fill-amber-500 text-amber-500" />
                  {product.rating} ({product.reviews})
                </div>
              </div>
              <p className="text-lg font-bold text-slate-900">Rs. {product.price.toLocaleString()}</p>
              <p className="text-sm text-slate-600">Redeem with {product.redeemCoins} coins</p>
              <p className="text-xs text-slate-500">{product.stock} seats left</p>
              <div className="flex gap-2">
                <button
                  type="button"
                  className="btn-primary inline-flex flex-1 items-center justify-center gap-2"
                  onClick={() => addToCart(product.name)}
                >
                  <ShoppingCart className="h-4 w-4" />
                  Add to cart
                </button>
                <button
                  type="button"
                  className="btn-outline inline-flex flex-1 items-center justify-center gap-2"
                  onClick={() => buyNow(product.name)}
                >
                  Buy now
                </button>
                <button
                  type="button"
                  className={`rounded-lg border px-3 py-2 transition ${
                    wishlist.has(product.id)
                      ? 'border-rose-300 bg-rose-50 text-rose-600'
                      : 'border-grayBorder bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                  onClick={() => toggleWishlist(product.id)}
                  aria-label="Toggle wishlist"
                >
                  <Heart className={`h-4 w-4 ${wishlist.has(product.id) ? 'fill-rose-500 text-rose-500' : ''}`} />
                </button>
              </div>
            </div>
          </SurfaceSection>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="rounded-xl border border-grayBorder bg-slate-50 p-8 text-center text-sm text-slate-500">
          No products match your filters. Try adjusting category or search.
        </div>
      )}
    </div>
  );
}

