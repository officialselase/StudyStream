import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, Heart, ShoppingCart, Package, Download, 
  Eye, Star, Calendar, User, FileText, Ruler, Globe,
  AlertCircle, CheckCircle, Clock, Truck
} from 'lucide-react';

interface OrderableMaterial {
  id: number;
  title: string;
  slug: string;
  description: string;
  detailed_description: string;
  material_format: string;
  category: {
    id: number;
    name: string;
    slug: string;
    description: string;
    icon: string;
    color: string;
  };
  target_audience: string[];
  dimensions: string;
  pages: number | null;
  weight_grams: number | null;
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
  sample_pdf_url: string;
  related_resource: any;
  author: string;
  publisher: string;
  publication_date: string;
  isbn: string;
  tags: string[];
  keywords: string;
  is_featured: boolean;
  is_new: boolean;
  view_count: number;
  order_count: number;
  is_wishlisted: boolean;
  related_materials: OrderableMaterial[];
  created_at: string;
  updated_at: string;
}

const MaterialDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [material, setMaterial] = useState<OrderableMaterial | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [addingToCart, setAddingToCart] = useState(false);

  useEffect(() => {
    if (slug) {
      fetchMaterial();
    }
  }, [slug]);

  const fetchMaterial = async () => {
    try {
      setLoading(true);
      const response = await fetch(`/api/materials/catalog/${slug}/`);
      if (response.ok) {
        const data = await response.json();
        setMaterial(data);
        setQuantity(data.min_order_quantity || 1);
      } else if (response.status === 404) {
        setError('Material not found');
      } else {
        setError('Failed to fetch material details');
      }
    } catch (err) {
      setError('Error fetching material details');
      console.error('Error fetching material:', err);
    } finally {
      setLoading(false);
    }
  };

  const toggleWishlist = async () => {
    if (!material) return;

    try {
      const method = material.is_wishlisted ? 'DELETE' : 'POST';
      const response = await fetch(`/api/materials/${material.id}/wishlist/`, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: method === 'POST' ? JSON.stringify({ quantity: 1 }) : undefined
      });

      if (response.ok) {
        setMaterial(prev => prev ? { ...prev, is_wishlisted: !prev.is_wishlisted } : null);
      }
    } catch (err) {
      console.error('Error toggling wishlist:', err);
    }
  };

  const addToCart = async () => {
    if (!material) return;

    setAddingToCart(true);
    try {
      // For now, we'll just store in localStorage
      // In a real app, this would be sent to the backend
      const cart = JSON.parse(localStorage.getItem('materialCart') || '{}');
      cart[material.id] = (cart[material.id] || 0) + quantity;
      localStorage.setItem('materialCart', JSON.stringify(cart));
      
      // Show success message or redirect to cart
      alert(`Added ${quantity} ${material.title} to cart`);
    } catch (err) {
      console.error('Error adding to cart:', err);
      alert('Error adding to cart');
    } finally {
      setAddingToCart(false);
    }
  };

  const downloadSample = async () => {
    if (!material?.sample_pdf_url) return;
    
    try {
      window.open(material.sample_pdf_url, '_blank');
    } catch (err) {
      console.error('Error downloading sample:', err);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/4 mb-8"></div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="h-96 bg-gray-200 rounded-lg"></div>
              <div className="space-y-4">
                <div className="h-8 bg-gray-200 rounded w-3/4"></div>
                <div className="h-4 bg-gray-200 rounded w-full"></div>
                <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                <div className="h-32 bg-gray-200 rounded"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !material) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Material Not Found</h1>
            <p className="text-gray-600 mb-4">{error}</p>
            <Link
              to="/materials"
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Materials
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const isAvailable = material.availability_status === 'available' && material.stock_quantity > 0;
  const isLimited = material.availability_status === 'limited';

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center space-x-2 text-sm">
            <Link to="/materials" className="text-blue-600 hover:text-blue-800">
              Educational Materials
            </Link>
            <span className="text-gray-400">/</span>
            <Link to={`/materials?category=${material.category.slug}`} className="text-blue-600 hover:text-blue-800">
              {material.category.name}
            </Link>
            <span className="text-gray-400">/</span>
            <span className="text-gray-900">{material.title}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Material Image and Gallery */}
          <div className="space-y-4">
            <div className="relative bg-white rounded-lg shadow-md overflow-hidden">
              <div className="aspect-w-4 aspect-h-3 h-96">
                {material.preview_image_url ? (
                  <img
                    src={material.preview_image_url}
                    alt={material.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gray-100">
                    <Package className="h-24 w-24 text-gray-400" />
                  </div>
                )}
              </div>

              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                {material.is_featured && (
                  <span className="bg-yellow-500 text-white text-sm px-3 py-1 rounded-full flex items-center">
                    <Star className="h-4 w-4 mr-1" />
                    Featured
                  </span>
                )}
                {material.is_new && (
                  <span className="bg-green-500 text-white text-sm px-3 py-1 rounded-full">
                    New
                  </span>
                )}
                {material.is_free && (
                  <span className="bg-blue-500 text-white text-sm px-3 py-1 rounded-full">
                    Free
                  </span>
                )}
              </div>
            </div>

            {/* Sample Download */}
            {material.sample_pdf_url && (
              <button
                onClick={downloadSample}
                className="w-full flex items-center justify-center px-4 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
              >
                <Download className="h-5 w-5 mr-2" />
                Download Sample PDF
              </button>
            )}
          </div>

          {/* Material Details */}
          <div className="space-y-6">
            {/* Title and Basic Info */}
            <div>
              <div className="flex items-start justify-between mb-2">
                <h1 className="text-3xl font-bold text-gray-900">{material.title}</h1>
                <button
                  onClick={toggleWishlist}
                  className={`p-2 rounded-full ${
                    material.is_wishlisted 
                      ? 'bg-red-500 text-white' 
                      : 'bg-gray-100 text-gray-600 hover:text-red-500'
                  } transition-colors`}
                >
                  <Heart className={`h-5 w-5 ${material.is_wishlisted ? 'fill-current' : ''}`} />
                </button>
              </div>

              <p className="text-lg text-gray-600 mb-4">{material.description}</p>

              {/* Category and Tags */}
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <Link
                  to={`/materials?category=${material.category.slug}`}
                  className="inline-flex items-center px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm hover:bg-blue-200 transition-colors"
                >
                  {material.category.name}
                </Link>
                {material.tags.slice(0, 3).map((tag, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Availability Status */}
            <div className="bg-white rounded-lg shadow-md p-4">
              <div className="flex items-center mb-2">
                {isAvailable ? (
                  <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                ) : isLimited ? (
                  <Clock className="h-5 w-5 text-yellow-500 mr-2" />
                ) : (
                  <AlertCircle className="h-5 w-5 text-red-500 mr-2" />
                )}
                <span className={`font-medium ${
                  isAvailable ? 'text-green-800' : isLimited ? 'text-yellow-800' : 'text-red-800'
                }`}>
                  {material.availability_display}
                </span>
              </div>
              
              {material.stock_quantity > 0 && (
                <p className="text-sm text-gray-600">
                  {material.stock_quantity} units available
                </p>
              )}
            </div>

            {/* Pricing */}
            <div className="bg-white rounded-lg shadow-md p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-2xl font-bold text-gray-900">
                  {material.total_cost_display}
                </span>
                {!material.is_free && (
                  <div className="text-right text-sm text-gray-600">
                    <div>Unit: GHS {material.unit_cost.toFixed(2)}</div>
                    {material.shipping_cost > 0 && (
                      <div>Shipping: GHS {material.shipping_cost.toFixed(2)}</div>
                    )}
                  </div>
                )}
              </div>
              
              {!material.is_free && material.shipping_cost > 0 && (
                <div className="flex items-center text-sm text-gray-600">
                  <Truck className="h-4 w-4 mr-1" />
                  Shipping costs apply
                </div>
              )}
            </div>

            {/* Quantity and Add to Cart */}
            {isAvailable && (
              <div className="bg-white rounded-lg shadow-md p-4">
                <div className="flex items-center justify-between mb-4">
                  <label className="block text-sm font-medium text-gray-700">
                    Quantity
                  </label>
                  <span className="text-sm text-gray-500">
                    Min: {material.min_order_quantity}, Max: {material.max_order_quantity}
                  </span>
                </div>
                
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex items-center">
                    <button
                      onClick={() => setQuantity(Math.max(material.min_order_quantity, quantity - 1))}
                      className="w-10 h-10 rounded-l-lg bg-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-300"
                    >
                      -
                    </button>
                    <input
                      type="number"
                      value={quantity}
                      onChange={(e) => {
                        const val = parseInt(e.target.value) || material.min_order_quantity;
                        setQuantity(Math.min(material.max_order_quantity, Math.max(material.min_order_quantity, val)));
                      }}
                      min={material.min_order_quantity}
                      max={material.max_order_quantity}
                      className="w-16 h-10 text-center border-t border-b border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <button
                      onClick={() => setQuantity(Math.min(material.max_order_quantity, quantity + 1))}
                      className="w-10 h-10 rounded-r-lg bg-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-300"
                    >
                      +
                    </button>
                  </div>
                  
                  <div className="text-sm text-gray-600">
                    Total: {material.is_free ? 'Free' : `GHS ${((material.unit_cost + material.shipping_cost) * quantity).toFixed(2)}`}
                  </div>
                </div>

                <button
                  onClick={addToCart}
                  disabled={addingToCart}
                  className="w-full flex items-center justify-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-blue-400 transition-colors"
                >
                  <ShoppingCart className="h-5 w-5 mr-2" />
                  {addingToCart ? 'Adding...' : 'Add to Cart'}
                </button>
              </div>
            )}

            {/* Material Specifications */}
            <div className="bg-white rounded-lg shadow-md p-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Specifications</h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-medium text-gray-700">Format:</span>
                  <span className="ml-2 text-gray-600 capitalize">
                    {material.material_format.replace('_', ' ')}
                  </span>
                </div>
                
                {material.dimensions && (
                  <div>
                    <span className="font-medium text-gray-700">Dimensions:</span>
                    <span className="ml-2 text-gray-600">{material.dimensions}</span>
                  </div>
                )}
                
                {material.pages && (
                  <div>
                    <span className="font-medium text-gray-700">Pages:</span>
                    <span className="ml-2 text-gray-600">{material.pages}</span>
                  </div>
                )}
                
                <div>
                  <span className="font-medium text-gray-700">Language:</span>
                  <span className="ml-2 text-gray-600 uppercase">{material.language}</span>
                </div>
                
                {material.weight_grams && (
                  <div>
                    <span className="font-medium text-gray-700">Weight:</span>
                    <span className="ml-2 text-gray-600">{material.weight_grams}g</span>
                  </div>
                )}
                
                {material.author && (
                  <div>
                    <span className="font-medium text-gray-700">Author:</span>
                    <span className="ml-2 text-gray-600">{material.author}</span>
                  </div>
                )}
                
                {material.publisher && (
                  <div>
                    <span className="font-medium text-gray-700">Publisher:</span>
                    <span className="ml-2 text-gray-600">{material.publisher}</span>
                  </div>
                )}
                
                {material.isbn && (
                  <div>
                    <span className="font-medium text-gray-700">ISBN:</span>
                    <span className="ml-2 text-gray-600">{material.isbn}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Target Audience */}
            {material.target_audience.length > 0 && (
              <div className="bg-white rounded-lg shadow-md p-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Target Audience</h3>
                <div className="flex flex-wrap gap-2">
                  {material.target_audience.map((audience, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm capitalize"
                    >
                      {audience.replace('_', ' ')}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Detailed Description */}
        {material.detailed_description && (
          <div className="mt-8 bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Description</h2>
            <div className="prose max-w-none text-gray-700">
              {material.detailed_description.split('\n').map((paragraph, index) => (
                <p key={index} className="mb-4">{paragraph}</p>
              ))}
            </div>
          </div>
        )}

        {/* Related Materials */}
        {material.related_materials.length > 0 && (
          <div className="mt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Related Materials</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {material.related_materials.map((relatedMaterial) => (
                <Link
                  key={relatedMaterial.id}
                  to={`/materials/${relatedMaterial.slug}`}
                  className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
                >
                  <div className="h-32 bg-gray-200">
                    {relatedMaterial.preview_image_url ? (
                      <img
                        src={relatedMaterial.preview_image_url}
                        alt={relatedMaterial.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Package className="h-8 w-8 text-gray-400" />
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 line-clamp-2 mb-2">
                      {relatedMaterial.title}
                    </h3>
                    <p className="text-sm text-gray-600 line-clamp-2 mb-2">
                      {relatedMaterial.description}
                    </p>
                    <div className="text-sm font-medium text-blue-600">
                      {relatedMaterial.total_cost_display}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MaterialDetail;