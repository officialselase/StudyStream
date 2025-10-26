import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, ShoppingCart, Heart, Eye, Package, Star } from 'lucide-react';

interface OrderableMaterial {
  id: number;
  title: string;
  slug: string;
  description: string;
  material_format: string;
  category_name: string;
  category_slug: string;
  target_audience: string[];
  dimensions: string;
  pages: number | null;
  language: string;
  availability_status: string;
  availability_display: string;
  stock_quantity: number;
  max_order_quantity: number;
  min_order_quantity: number;
  is_free: boolean;
  unit_cost: number;
  shipping_cost: number;
  total_cost_display: string;
  preview_image_url: string;
  tags: string[];
  is_featured: boolean;
  is_new: boolean;
  view_count: number;
  order_count: number;
  is_wishlisted: boolean;
  created_at: string;
}

interface Category {
  id: number;
  name: string;
  slug: string;
  description: string;
  icon: string;
  color: string;
  resource_count: number;
}

interface FilterState {
  category: string;
  format: string;
  availability: string;
  audience: string;
  language: string;
  cost: string;
  search: string;
  featured: boolean;
  new: boolean;
}

const OrderMaterials: React.FC = () => {
  const [materials, setMaterials] = useState<OrderableMaterial[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState<FilterState>({
    category: '',
    format: '',
    availability: '',
    audience: '',
    language: '',
    cost: '',
    search: '',
    featured: false,
    new: false
  });

  const [cart, setCart] = useState<{[key: number]: number}>({});

  useEffect(() => {
    fetchCategories();
    fetchMaterials();
  }, [filters]);

  const fetchCategories = async () => {
    try {
      const response = await fetch('/api/content/categories/');
      if (response.ok) {
        const data = await response.json();
        setCategories(Array.isArray(data) ? data : []);
      } else {
        // Provide fallback categories if backend is not available
        setCategories([]);
      }
    } catch (err) {
      console.error('Error fetching categories:', err);
      setCategories([]);
    }
  };

  const fetchMaterials = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      
      if (filters.category) params.append('category', filters.category);
      if (filters.format) params.append('format', filters.format);
      if (filters.availability) params.append('availability', filters.availability);
      if (filters.audience) params.append('audience', filters.audience);
      if (filters.language) params.append('language', filters.language);
      if (filters.cost) params.append('cost', filters.cost);
      if (filters.search) params.append('search', filters.search);
      if (filters.featured) params.append('featured', 'true');
      if (filters.new) params.append('new', 'true');

      const response = await fetch(`/api/materials/catalog/?${params.toString()}`);
      if (response.ok) {
        const data = await response.json();
        setMaterials(Array.isArray(data) ? data : (data.results || []));
      } else {
        setError('Failed to fetch materials');
        setMaterials([]);
      }
    } catch (err) {
      setError('Error fetching materials');
      setMaterials([]);
      console.error('Error fetching materials:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (key: keyof FilterState, value: string | boolean) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters({
      category: '',
      format: '',
      availability: '',
      audience: '',
      language: '',
      cost: '',
      search: '',
      featured: false,
      new: false
    });
  };

  const addToCart = (materialId: number, quantity: number = 1) => {
    setCart(prev => ({
      ...prev,
      [materialId]: (prev[materialId] || 0) + quantity
    }));
  };

  const removeFromCart = (materialId: number) => {
    setCart(prev => {
      const newCart = { ...prev };
      delete newCart[materialId];
      return newCart;
    });
  };

  const updateCartQuantity = (materialId: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(materialId);
    } else {
      setCart(prev => ({ ...prev, [materialId]: quantity }));
    }
  };

  const toggleWishlist = async (materialId: number) => {
    try {
      const material = materials.find(m => m.id === materialId);
      if (!material) return;

      const method = material.is_wishlisted ? 'DELETE' : 'POST';
      const response = await fetch(`/api/materials/${materialId}/wishlist/`, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: method === 'POST' ? JSON.stringify({ quantity: 1 }) : undefined
      });

      if (response.ok) {
        setMaterials(prev => prev.map(m => 
          m.id === materialId 
            ? { ...m, is_wishlisted: !m.is_wishlisted }
            : m
        ));
      }
    } catch (err) {
      console.error('Error toggling wishlist:', err);
    }
  };

  const cartItemCount = Object.values(cart).reduce((sum, qty) => sum + qty, 0);

  if (loading && materials.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/3 mb-4"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-white rounded-lg shadow-md p-6">
                  <div className="h-48 bg-gray-200 rounded mb-4"></div>
                  <div className="h-4 bg-gray-200 rounded mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Order Educational Materials</h1>
              <p className="mt-2 text-gray-600">
                Browse and order physical educational materials for cancer support and awareness
              </p>
            </div>
            
            {/* Cart Summary */}
            {cartItemCount > 0 && (
              <div className="mt-4 lg:mt-0">
                <Link
                  to="/materials/cart"
                  className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <ShoppingCart className="h-5 w-5 mr-2" />
                  Cart ({cartItemCount})
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="lg:w-1/4">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-4">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900">Filters</h2>
                <button
                  onClick={clearFilters}
                  className="text-sm text-blue-600 hover:text-blue-800"
                >
                  Clear All
                </button>
              </div>

              {/* Search */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Search Materials
                </label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    value={filters.search}
                    onChange={(e) => handleFilterChange('search', e.target.value)}
                    placeholder="Search by title, description..."
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Quick Filters */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Quick Filters
                </label>
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={filters.featured}
                      onChange={(e) => handleFilterChange('featured', e.target.checked)}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="ml-2 text-sm text-gray-700">Featured Materials</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={filters.new}
                      onChange={(e) => handleFilterChange('new', e.target.checked)}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="ml-2 text-sm text-gray-700">New Materials</span>
                  </label>
                </div>
              </div>

              {/* Category Filter */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Category
                </label>
                <select
                  value={filters.category}
                  onChange={(e) => handleFilterChange('category', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">All Categories</option>
                  {Array.isArray(categories) && categories.map(category => (
                    <option key={category.id} value={category.slug}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Format Filter */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Material Format
                </label>
                <select
                  value={filters.format}
                  onChange={(e) => handleFilterChange('format', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">All Formats</option>
                  <option value="print">Print Material</option>
                  <option value="booklet">Booklet</option>
                  <option value="brochure">Brochure</option>
                  <option value="poster">Poster</option>
                  <option value="flyer">Flyer</option>
                  <option value="card">Information Card</option>
                  <option value="kit">Educational Kit</option>
                  <option value="dvd">DVD/CD</option>
                  <option value="usb">USB Drive</option>
                  <option value="other">Other</option>
                </select>
              </div>

              {/* Availability Filter */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Availability
                </label>
                <select
                  value={filters.availability}
                  onChange={(e) => handleFilterChange('availability', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">All Materials</option>
                  <option value="available">Available</option>
                  <option value="limited">Limited Stock</option>
                  <option value="out_of_stock">Out of Stock</option>
                </select>
              </div>

              {/* Cost Filter */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Cost
                </label>
                <select
                  value={filters.cost}
                  onChange={(e) => handleFilterChange('cost', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">All Materials</option>
                  <option value="free">Free</option>
                  <option value="paid">Paid</option>
                </select>
              </div>

              {/* Language Filter */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Language
                </label>
                <select
                  value={filters.language}
                  onChange={(e) => handleFilterChange('language', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">All Languages</option>
                  <option value="en">English</option>
                  <option value="tw">Twi</option>
                  <option value="ga">Ga</option>
                  <option value="ee">Ewe</option>
                </select>
              </div>
            </div>
          </div>

          {/* Materials Grid */}
          <div className="lg:w-3/4">
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                <p className="text-red-800">{error}</p>
              </div>
            )}

            {materials.length === 0 && !loading ? (
              <div className="text-center py-12">
                <Package className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No materials found</h3>
                <p className="text-gray-600">Try adjusting your filters or search terms.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {materials.map((material) => (
                  <div key={material.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                    {/* Material Image */}
                    <div className="relative h-48 bg-gray-200">
                      {material.preview_image_url ? (
                        <img
                          src={material.preview_image_url}
                          alt={material.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <Package className="h-12 w-12 text-gray-400" />
                        </div>
                      )}
                      
                      {/* Badges */}
                      <div className="absolute top-2 left-2 flex flex-col gap-1">
                        {material.is_featured && (
                          <span className="bg-yellow-500 text-white text-xs px-2 py-1 rounded-full flex items-center">
                            <Star className="h-3 w-3 mr-1" />
                            Featured
                          </span>
                        )}
                        {material.is_new && (
                          <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full">
                            New
                          </span>
                        )}
                        {material.is_free && (
                          <span className="bg-blue-500 text-white text-xs px-2 py-1 rounded-full">
                            Free
                          </span>
                        )}
                      </div>

                      {/* Wishlist Button */}
                      <button
                        onClick={() => toggleWishlist(material.id)}
                        className={`absolute top-2 right-2 p-2 rounded-full ${
                          material.is_wishlisted 
                            ? 'bg-red-500 text-white' 
                            : 'bg-white text-gray-600 hover:text-red-500'
                        } transition-colors`}
                      >
                        <Heart className={`h-4 w-4 ${material.is_wishlisted ? 'fill-current' : ''}`} />
                      </button>
                    </div>

                    {/* Material Info */}
                    <div className="p-4">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="text-lg font-semibold text-gray-900 line-clamp-2">
                          {material.title}
                        </h3>
                      </div>

                      <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                        {material.description}
                      </p>

                      {/* Material Details */}
                      <div className="space-y-1 mb-4">
                        <div className="flex items-center text-sm text-gray-500">
                          <span className="font-medium">Format:</span>
                          <span className="ml-1 capitalize">{material.material_format.replace('_', ' ')}</span>
                        </div>
                        {material.pages && (
                          <div className="flex items-center text-sm text-gray-500">
                            <span className="font-medium">Pages:</span>
                            <span className="ml-1">{material.pages}</span>
                          </div>
                        )}
                        {material.dimensions && (
                          <div className="flex items-center text-sm text-gray-500">
                            <span className="font-medium">Size:</span>
                            <span className="ml-1">{material.dimensions}</span>
                          </div>
                        )}
                        <div className="flex items-center text-sm text-gray-500">
                          <span className="font-medium">Language:</span>
                          <span className="ml-1 uppercase">{material.language}</span>
                        </div>
                      </div>

                      {/* Availability Status */}
                      <div className="mb-4">
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                          material.availability_status === 'available' 
                            ? 'bg-green-100 text-green-800'
                            : material.availability_status === 'limited'
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {material.availability_display}
                        </span>
                      </div>

                      {/* Price and Actions */}
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-lg font-bold text-gray-900">
                            {material.total_cost_display}
                          </span>
                          {!material.is_free && material.shipping_cost && Number(material.shipping_cost) > 0 && (
                            <p className="text-xs text-gray-500">
                              + GHS {Number(material.shipping_cost).toFixed(2)} shipping
                            </p>
                          )}
                        </div>

                        <div className="flex items-center gap-2">
                          {cart[material.id] ? (
                            <div className="flex items-center gap-1">
                              <button
                                onClick={() => updateCartQuantity(material.id, cart[material.id] - 1)}
                                className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-300"
                              >
                                -
                              </button>
                              <span className="w-8 text-center text-sm font-medium">
                                {cart[material.id]}
                              </span>
                              <button
                                onClick={() => updateCartQuantity(material.id, cart[material.id] + 1)}
                                disabled={cart[material.id] >= material.max_order_quantity}
                                className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
                              >
                                +
                              </button>
                            </div>
                          ) : (
                            <button
                              onClick={() => addToCart(material.id)}
                              disabled={material.availability_status === 'out_of_stock'}
                              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors text-sm"
                            >
                              Add to Cart
                            </button>
                          )}
                        </div>
                      </div>

                      {/* View Details Link */}
                      <div className="mt-3 pt-3 border-t border-gray-200">
                        <Link
                          to={`/materials/${material.slug}`}
                          className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center"
                        >
                          <Eye className="h-4 w-4 mr-1" />
                          View Details
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderMaterials;