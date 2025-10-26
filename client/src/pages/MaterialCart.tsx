import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  ShoppingCart, Trash2, Plus, Minus, ArrowLeft, 
  Package, AlertCircle, CheckCircle, Truck, CreditCard
} from 'lucide-react';

interface CartItem {
  id: number;
  title: string;
  slug: string;
  description: string;
  material_format: string;
  preview_image_url: string;
  is_free: boolean;
  unit_cost: number;
  shipping_cost: number;
  max_order_quantity: number;
  min_order_quantity: number;
  availability_status: string;
  stock_quantity: number;
  quantity: number;
}

interface OrderForm {
  delivery_name: string;
  delivery_organization: string;
  delivery_address_line1: string;
  delivery_address_line2: string;
  delivery_city: string;
  delivery_region: string;
  delivery_postal_code: string;
  delivery_phone: string;
  delivery_email: string;
  purpose: string;
  special_instructions: string;
  delivery_method: string;
  requested_delivery_date: string;
}

const GHANA_REGIONS = [
  'Greater Accra', 'Ashanti', 'Western', 'Central', 'Eastern',
  'Northern', 'Upper East', 'Upper West', 'Volta', 'Brong-Ahafo',
  'Western North', 'Ahafo', 'Bono', 'Bono East', 'Oti', 'Savannah'
];

const MaterialCart: React.FC = () => {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [orderForm, setOrderForm] = useState<OrderForm>({
    delivery_name: '',
    delivery_organization: '',
    delivery_address_line1: '',
    delivery_address_line2: '',
    delivery_city: '',
    delivery_region: '',
    delivery_postal_code: '',
    delivery_phone: '',
    delivery_email: '',
    purpose: '',
    special_instructions: '',
    delivery_method: 'mail',
    requested_delivery_date: ''
  });
  const [errors, setErrors] = useState<{[key: string]: string}>({});

  useEffect(() => {
    loadCartItems();
  }, []);

  const loadCartItems = async () => {
    try {
      setLoading(true);
      const cart = JSON.parse(localStorage.getItem('materialCart') || '{}');
      const materialIds = Object.keys(cart).map(id => parseInt(id));
      
      if (materialIds.length === 0) {
        setCartItems([]);
        setLoading(false);
        return;
      }

      // Fetch material details for each item in cart
      const items: CartItem[] = [];
      for (const materialId of materialIds) {
        try {
          const response = await fetch(`/api/materials/catalog/?id=${materialId}`);
          if (response.ok) {
            const data = await response.json();
            const materials = data.results || data;
            const material = Array.isArray(materials) ? materials[0] : materials;
            
            if (material) {
              items.push({
                ...material,
                quantity: cart[materialId]
              });
            }
          }
        } catch (err) {
          console.error(`Error fetching material ${materialId}:`, err);
        }
      }
      
      setCartItems(items);
    } catch (err) {
      console.error('Error loading cart:', err);
    } finally {
      setLoading(false);
    }
  };

  const updateCartQuantity = (materialId: number, newQuantity: number) => {
    const item = cartItems.find(item => item.id === materialId);
    if (!item) return;

    if (newQuantity < item.min_order_quantity) {
      newQuantity = item.min_order_quantity;
    } else if (newQuantity > item.max_order_quantity) {
      newQuantity = item.max_order_quantity;
    } else if (newQuantity > item.stock_quantity) {
      newQuantity = item.stock_quantity;
    }

    // Update localStorage
    const cart = JSON.parse(localStorage.getItem('materialCart') || '{}');
    cart[materialId] = newQuantity;
    localStorage.setItem('materialCart', JSON.stringify(cart));

    // Update state
    setCartItems(prev => prev.map(item => 
      item.id === materialId ? { ...item, quantity: newQuantity } : item
    ));
  };

  const removeFromCart = (materialId: number) => {
    // Update localStorage
    const cart = JSON.parse(localStorage.getItem('materialCart') || '{}');
    delete cart[materialId];
    localStorage.setItem('materialCart', JSON.stringify(cart));

    // Update state
    setCartItems(prev => prev.filter(item => item.id !== materialId));
  };

  const clearCart = () => {
    localStorage.removeItem('materialCart');
    setCartItems([]);
  };

  const calculateTotals = () => {
    const subtotal = cartItems.reduce((sum, item) => {
      return sum + (item.unit_cost * item.quantity);
    }, 0);

    const shippingCost = cartItems.reduce((sum, item) => {
      return sum + (item.shipping_cost * item.quantity);
    }, 0);

    const total = subtotal + shippingCost;

    return { subtotal, shippingCost, total };
  };

  const validateForm = (): boolean => {
    const newErrors: {[key: string]: string} = {};

    if (!orderForm.delivery_name.trim()) {
      newErrors.delivery_name = 'Name is required';
    }

    if (!orderForm.delivery_address_line1.trim()) {
      newErrors.delivery_address_line1 = 'Address is required';
    }

    if (!orderForm.delivery_city.trim()) {
      newErrors.delivery_city = 'City is required';
    }

    if (!orderForm.delivery_region) {
      newErrors.delivery_region = 'Region is required';
    }

    if (!orderForm.delivery_phone.trim()) {
      newErrors.delivery_phone = 'Phone number is required';
    }

    if (!orderForm.purpose.trim()) {
      newErrors.purpose = 'Purpose is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const submitOrder = async () => {
    if (!validateForm()) return;

    setSubmitting(true);
    try {
      const orderData = {
        ...orderForm,
        items: cartItems.map(item => ({
          material_id: item.id,
          quantity: item.quantity,
          notes: ''
        }))
      };

      const response = await fetch('/api/materials/orders/create/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderData)
      });

      if (response.ok) {
        const order = await response.json();
        clearCart();
        navigate(`/materials/orders/${order.order_number}`, {
          state: { orderCreated: true }
        });
      } else {
        const errorData = await response.json();
        console.error('Order submission error:', errorData);
        alert('Error submitting order. Please try again.');
      }
    } catch (err) {
      console.error('Error submitting order:', err);
      alert('Error submitting order. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const { subtotal, shippingCost, total } = calculateTotals();
  const isCartEmpty = cartItems.length === 0;
  const isFreeOrder = total === 0;

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/3 mb-8"></div>
            <div className="space-y-4">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="bg-white rounded-lg shadow-md p-6">
                  <div className="flex items-center space-x-4">
                    <div className="h-16 w-16 bg-gray-200 rounded"></div>
                    <div className="flex-1 space-y-2">
                      <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                      <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                    </div>
                  </div>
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
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Link
                to="/materials"
                className="flex items-center text-blue-600 hover:text-blue-800 mr-4"
              >
                <ArrowLeft className="h-5 w-5 mr-1" />
                Back to Materials
              </Link>
              <h1 className="text-2xl font-bold text-gray-900">Shopping Cart</h1>
            </div>
            
            {!isCartEmpty && (
              <button
                onClick={clearCart}
                className="text-red-600 hover:text-red-800 text-sm font-medium"
              >
                Clear Cart
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {isCartEmpty ? (
          <div className="text-center py-12">
            <ShoppingCart className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
            <p className="text-gray-600 mb-6">Add some educational materials to get started.</p>
            <Link
              to="/materials"
              className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Browse Materials
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Cart Items ({cartItems.length})
              </h2>
              
              {cartItems.map((item) => (
                <div key={item.id} className="bg-white rounded-lg shadow-md p-6">
                  <div className="flex items-start space-x-4">
                    {/* Item Image */}
                    <div className="flex-shrink-0 w-16 h-16 bg-gray-200 rounded-lg overflow-hidden">
                      {item.preview_image_url ? (
                        <img
                          src={item.preview_image_url}
                          alt={item.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <Package className="h-6 w-6 text-gray-400" />
                        </div>
                      )}
                    </div>

                    {/* Item Details */}
                    <div className="flex-1 min-w-0">
                      <Link
                        to={`/materials/${item.slug}`}
                        className="text-lg font-semibold text-gray-900 hover:text-blue-600 line-clamp-2"
                      >
                        {item.title}
                      </Link>
                      <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                        {item.description}
                      </p>
                      <div className="flex items-center mt-2 text-sm text-gray-500">
                        <span className="capitalize">{item.material_format.replace('_', ' ')}</span>
                        {item.availability_status !== 'available' && (
                          <>
                            <span className="mx-2">•</span>
                            <span className={`${
                              item.availability_status === 'limited' ? 'text-yellow-600' : 'text-red-600'
                            }`}>
                              {item.availability_status === 'limited' ? 'Limited Stock' : 'Out of Stock'}
                            </span>
                          </>
                        )}
                      </div>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                        disabled={item.quantity <= item.min_order_quantity}
                        className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="w-8 text-center font-medium">{item.quantity}</span>
                      <button
                        onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                        disabled={item.quantity >= Math.min(item.max_order_quantity, item.stock_quantity)}
                        className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>

                    {/* Price and Remove */}
                    <div className="text-right">
                      <div className="text-lg font-semibold text-gray-900">
                        {item.is_free ? 'Free' : `GHS ${((item.unit_cost + item.shipping_cost) * item.quantity).toFixed(2)}`}
                      </div>
                      {!item.is_free && (
                        <div className="text-sm text-gray-500">
                          GHS {item.unit_cost.toFixed(2)} + GHS {item.shipping_cost.toFixed(2)} shipping
                        </div>
                      )}
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="mt-2 text-red-600 hover:text-red-800 text-sm flex items-center"
                      >
                        <Trash2 className="h-4 w-4 mr-1" />
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="space-y-6">
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Order Summary</h3>
                
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span>Subtotal:</span>
                    <span>{isFreeOrder ? 'Free' : `GHS ${subtotal.toFixed(2)}`}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Shipping:</span>
                    <span>{isFreeOrder ? 'Free' : `GHS ${shippingCost.toFixed(2)}`}</span>
                  </div>
                  <div className="border-t pt-2">
                    <div className="flex justify-between font-semibold">
                      <span>Total:</span>
                      <span>{isFreeOrder ? 'Free' : `GHS ${total.toFixed(2)}`}</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => setShowCheckout(true)}
                  className="w-full flex items-center justify-center px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <CreditCard className="h-5 w-5 mr-2" />
                  Proceed to Checkout
                </button>
              </div>

              {/* Delivery Info */}
              <div className="bg-blue-50 rounded-lg p-4">
                <div className="flex items-start">
                  <Truck className="h-5 w-5 text-blue-600 mt-0.5 mr-3" />
                  <div>
                    <h4 className="font-medium text-blue-900">Delivery Information</h4>
                    <p className="text-sm text-blue-700 mt-1">
                      Materials will be delivered to your specified address in Ghana. 
                      Processing time is typically 3-5 business days.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Checkout Modal */}
      {showCheckout && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-screen overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Checkout</h2>
                <button
                  onClick={() => setShowCheckout(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ×
                </button>
              </div>

              <form onSubmit={(e) => { e.preventDefault(); submitOrder(); }} className="space-y-6">
                {/* Personal Information */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Personal Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        value={orderForm.delivery_name}
                        onChange={(e) => setOrderForm(prev => ({ ...prev, delivery_name: e.target.value }))}
                        className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                          errors.delivery_name ? 'border-red-300' : 'border-gray-300'
                        }`}
                      />
                      {errors.delivery_name && (
                        <p className="text-red-600 text-sm mt-1">{errors.delivery_name}</p>
                      )}
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Organization (Optional)
                      </label>
                      <input
                        type="text"
                        value={orderForm.delivery_organization}
                        onChange={(e) => setOrderForm(prev => ({ ...prev, delivery_organization: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                </div>

                {/* Delivery Address */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Delivery Address</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Address Line 1 *
                      </label>
                      <input
                        type="text"
                        value={orderForm.delivery_address_line1}
                        onChange={(e) => setOrderForm(prev => ({ ...prev, delivery_address_line1: e.target.value }))}
                        className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                          errors.delivery_address_line1 ? 'border-red-300' : 'border-gray-300'
                        }`}
                      />
                      {errors.delivery_address_line1 && (
                        <p className="text-red-600 text-sm mt-1">{errors.delivery_address_line1}</p>
                      )}
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Address Line 2 (Optional)
                      </label>
                      <input
                        type="text"
                        value={orderForm.delivery_address_line2}
                        onChange={(e) => setOrderForm(prev => ({ ...prev, delivery_address_line2: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          City *
                        </label>
                        <input
                          type="text"
                          value={orderForm.delivery_city}
                          onChange={(e) => setOrderForm(prev => ({ ...prev, delivery_city: e.target.value }))}
                          className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                            errors.delivery_city ? 'border-red-300' : 'border-gray-300'
                          }`}
                        />
                        {errors.delivery_city && (
                          <p className="text-red-600 text-sm mt-1">{errors.delivery_city}</p>
                        )}
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Region *
                        </label>
                        <select
                          value={orderForm.delivery_region}
                          onChange={(e) => setOrderForm(prev => ({ ...prev, delivery_region: e.target.value }))}
                          className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                            errors.delivery_region ? 'border-red-300' : 'border-gray-300'
                          }`}
                        >
                          <option value="">Select Region</option>
                          {GHANA_REGIONS.map(region => (
                            <option key={region} value={region}>{region}</option>
                          ))}
                        </select>
                        {errors.delivery_region && (
                          <p className="text-red-600 text-sm mt-1">{errors.delivery_region}</p>
                        )}
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Postal Code
                        </label>
                        <input
                          type="text"
                          value={orderForm.delivery_postal_code}
                          onChange={(e) => setOrderForm(prev => ({ ...prev, delivery_postal_code: e.target.value }))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Contact Information */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Contact Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        value={orderForm.delivery_phone}
                        onChange={(e) => setOrderForm(prev => ({ ...prev, delivery_phone: e.target.value }))}
                        className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                          errors.delivery_phone ? 'border-red-300' : 'border-gray-300'
                        }`}
                      />
                      {errors.delivery_phone && (
                        <p className="text-red-600 text-sm mt-1">{errors.delivery_phone}</p>
                      )}
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Email (Optional)
                      </label>
                      <input
                        type="email"
                        value={orderForm.delivery_email}
                        onChange={(e) => setOrderForm(prev => ({ ...prev, delivery_email: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                </div>

                {/* Order Details */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Order Details</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Purpose for Materials *
                      </label>
                      <textarea
                        value={orderForm.purpose}
                        onChange={(e) => setOrderForm(prev => ({ ...prev, purpose: e.target.value }))}
                        rows={3}
                        placeholder="Please describe how you plan to use these materials..."
                        className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                          errors.purpose ? 'border-red-300' : 'border-gray-300'
                        }`}
                      />
                      {errors.purpose && (
                        <p className="text-red-600 text-sm mt-1">{errors.purpose}</p>
                      )}
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Special Instructions (Optional)
                      </label>
                      <textarea
                        value={orderForm.special_instructions}
                        onChange={(e) => setOrderForm(prev => ({ ...prev, special_instructions: e.target.value }))}
                        rows={2}
                        placeholder="Any special delivery instructions..."
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Delivery Method
                        </label>
                        <select
                          value={orderForm.delivery_method}
                          onChange={(e) => setOrderForm(prev => ({ ...prev, delivery_method: e.target.value }))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                          <option value="mail">Mail Delivery</option>
                          <option value="courier">Courier Service</option>
                          <option value="pickup">Pickup</option>
                          <option value="bulk_delivery">Bulk Delivery</option>
                        </select>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Requested Delivery Date
                        </label>
                        <input
                          type="date"
                          value={orderForm.requested_delivery_date}
                          onChange={(e) => setOrderForm(prev => ({ ...prev, requested_delivery_date: e.target.value }))}
                          min={new Date().toISOString().split('T')[0]}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Order Summary */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-900 mb-2">Order Summary</h4>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span>Items ({cartItems.length}):</span>
                      <span>{isFreeOrder ? 'Free' : `GHS ${subtotal.toFixed(2)}`}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Shipping:</span>
                      <span>{isFreeOrder ? 'Free' : `GHS ${shippingCost.toFixed(2)}`}</span>
                    </div>
                    <div className="flex justify-between font-semibold text-base border-t pt-1">
                      <span>Total:</span>
                      <span>{isFreeOrder ? 'Free' : `GHS ${total.toFixed(2)}`}</span>
                    </div>
                  </div>
                </div>

                {/* Submit Buttons */}
                <div className="flex space-x-4">
                  <button
                    type="button"
                    onClick={() => setShowCheckout(false)}
                    className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex-1 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-blue-400 transition-colors"
                  >
                    {submitting ? 'Submitting...' : 'Submit Order'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MaterialCart;