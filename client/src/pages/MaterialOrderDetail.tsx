import React, { useState, useEffect } from 'react';
import { useParams, Link, useLocation } from 'react-router-dom';
import { 
  ArrowLeft, Package, CheckCircle, Clock, Truck, 
  AlertCircle, Calendar, MapPin, Phone, Mail, 
  FileText, User, Building, CreditCard
} from 'lucide-react';

interface OrderItem {
  id: number;
  material: {
    id: number;
    title: string;
    slug: string;
    description: string;
    material_format: string;
    preview_image_url: string;
  };
  quantity: number;
  unit_cost: number;
  total_cost: number;
  total_cost_display: string;
  notes: string;
}

interface MaterialOrder {
  id: number;
  order_number: string;
  status: string;
  status_display: string;
  delivery_method: string;
  tracking_number: string;
  delivery_name: string;
  delivery_organization: string;
  delivery_address: string;
  delivery_phone: string;
  delivery_email: string;
  purpose: string;
  special_instructions: string;
  subtotal: number;
  shipping_cost: number;
  total_cost: number;
  total_cost_display: string;
  requested_delivery_date: string;
  total_items: number;
  items: OrderItem[];
  created_at: string;
  updated_at: string;
  approved_at: string;
  shipped_at: string;
  delivered_at: string;
}

interface StatusHistoryItem {
  id: number;
  previous_status: string;
  new_status: string;
  changed_by_name: string;
  notes: string;
  created_at: string;
}

const MaterialOrderDetail: React.FC = () => {
  const { orderNumber } = useParams<{ orderNumber: string }>();
  const location = useLocation();
  const [order, setOrder] = useState<MaterialOrder | null>(null);
  const [statusHistory, setStatusHistory] = useState<StatusHistoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [cancelling, setCancelling] = useState(false);

  const orderCreated = location.state?.orderCreated;

  useEffect(() => {
    if (orderNumber) {
      fetchOrder();
      fetchStatusHistory();
    }
  }, [orderNumber]);

  const fetchOrder = async () => {
    try {
      setLoading(true);
      const response = await fetch(`/api/materials/orders/${orderNumber}/`);
      if (response.ok) {
        const data = await response.json();
        setOrder(data);
      } else if (response.status === 404) {
        setError('Order not found');
      } else {
        setError('Failed to fetch order details');
      }
    } catch (err) {
      setError('Error fetching order details');
      console.error('Error fetching order:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchStatusHistory = async () => {
    try {
      const response = await fetch(`/api/materials/orders/${orderNumber}/history/`);
      if (response.ok) {
        const data = await response.json();
        setStatusHistory(data);
      }
    } catch (err) {
      console.error('Error fetching status history:', err);
    }
  };

  const cancelOrder = async () => {
    if (!order || !window.confirm('Are you sure you want to cancel this order?')) return;

    setCancelling(true);
    try {
      const response = await fetch(`/api/materials/orders/${orderNumber}/cancel/`, {
        method: 'POST'
      });

      if (response.ok) {
        setOrder(prev => prev ? { ...prev, status: 'cancelled', status_display: 'Cancelled' } : null);
        fetchStatusHistory(); // Refresh status history
      } else {
        const errorData = await response.json();
        alert(errorData.error || 'Failed to cancel order');
      }
    } catch (err) {
      console.error('Error cancelling order:', err);
      alert('Error cancelling order');
    } finally {
      setCancelling(false);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <Clock className="h-5 w-5 text-yellow-500" />;
      case 'approved':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'processing':
        return <Package className="h-5 w-5 text-blue-500" />;
      case 'shipped':
        return <Truck className="h-5 w-5 text-blue-600" />;
      case 'delivered':
        return <CheckCircle className="h-5 w-5 text-green-600" />;
      case 'cancelled':
        return <AlertCircle className="h-5 w-5 text-red-500" />;
      case 'rejected':
        return <AlertCircle className="h-5 w-5 text-red-600" />;
      default:
        return <Clock className="h-5 w-5 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'approved':
        return 'bg-green-100 text-green-800';
      case 'processing':
        return 'bg-blue-100 text-blue-800';
      case 'shipped':
        return 'bg-blue-100 text-blue-800';
      case 'delivered':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const canCancelOrder = order?.status === 'pending' || order?.status === 'approved';

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/3 mb-8"></div>
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <div className="h-6 bg-gray-200 rounded w-1/4 mb-4"></div>
              <div className="space-y-2">
                <div className="h-4 bg-gray-200 rounded w-full"></div>
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Order Not Found</h1>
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
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Order {order.order_number}</h1>
                <p className="text-gray-600">
                  Placed on {new Date(order.created_at).toLocaleDateString()}
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(order.status)}`}>
                {getStatusIcon(order.status)}
                <span className="ml-2">{order.status_display}</span>
              </span>
              
              {canCancelOrder && (
                <button
                  onClick={cancelOrder}
                  disabled={cancelling}
                  className="px-4 py-2 text-red-600 border border-red-300 rounded-lg hover:bg-red-50 disabled:opacity-50 transition-colors"
                >
                  {cancelling ? 'Cancelling...' : 'Cancel Order'}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Success Message */}
        {orderCreated && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
            <div className="flex items-center">
              <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
              <div>
                <h3 className="font-medium text-green-900">Order Submitted Successfully!</h3>
                <p className="text-green-700 text-sm mt-1">
                  Your order has been received and is being reviewed. You will be contacted once it's approved.
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Order Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Order Items */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Order Items ({order.total_items})
              </h2>
              
              <div className="space-y-4">
                {order.items.map((item) => (
                  <div key={item.id} className="flex items-start space-x-4 pb-4 border-b border-gray-200 last:border-b-0">
                    <div className="flex-shrink-0 w-16 h-16 bg-gray-200 rounded-lg overflow-hidden">
                      {item.material.preview_image_url ? (
                        <img
                          src={item.material.preview_image_url}
                          alt={item.material.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <Package className="h-6 w-6 text-gray-400" />
                        </div>
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <Link
                        to={`/materials/${item.material.slug}`}
                        className="text-lg font-medium text-gray-900 hover:text-blue-600 line-clamp-2"
                      >
                        {item.material.title}
                      </Link>
                      <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                        {item.material.description}
                      </p>
                      <div className="flex items-center mt-2 text-sm text-gray-500">
                        <span className="capitalize">{item.material.material_format.replace('_', ' ')}</span>
                        <span className="mx-2">•</span>
                        <span>Quantity: {item.quantity}</span>
                      </div>
                      {item.notes && (
                        <p className="text-sm text-gray-600 mt-1">
                          <span className="font-medium">Notes:</span> {item.notes}
                        </p>
                      )}
                    </div>

                    <div className="text-right">
                      <div className="text-lg font-medium text-gray-900">
                        {item.total_cost_display}
                      </div>
                      {item.unit_cost > 0 && (
                        <div className="text-sm text-gray-500">
                          GHS {item.unit_cost.toFixed(2)} each
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Delivery Information */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Delivery Information</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-medium text-gray-900 mb-2 flex items-center">
                    <User className="h-4 w-4 mr-2" />
                    Recipient
                  </h3>
                  <div className="text-sm text-gray-600 space-y-1">
                    <div>{order.delivery_name}</div>
                    {order.delivery_organization && (
                      <div className="flex items-center">
                        <Building className="h-4 w-4 mr-1" />
                        {order.delivery_organization}
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <h3 className="font-medium text-gray-900 mb-2 flex items-center">
                    <MapPin className="h-4 w-4 mr-2" />
                    Address
                  </h3>
                  <div className="text-sm text-gray-600">
                    {order.delivery_address}
                  </div>
                </div>

                <div>
                  <h3 className="font-medium text-gray-900 mb-2 flex items-center">
                    <Phone className="h-4 w-4 mr-2" />
                    Contact
                  </h3>
                  <div className="text-sm text-gray-600 space-y-1">
                    <div>{order.delivery_phone}</div>
                    {order.delivery_email && (
                      <div className="flex items-center">
                        <Mail className="h-4 w-4 mr-1" />
                        {order.delivery_email}
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <h3 className="font-medium text-gray-900 mb-2 flex items-center">
                    <Truck className="h-4 w-4 mr-2" />
                    Delivery Method
                  </h3>
                  <div className="text-sm text-gray-600 capitalize">
                    {order.delivery_method.replace('_', ' ')}
                  </div>
                  {order.tracking_number && (
                    <div className="text-sm text-gray-600 mt-1">
                      <span className="font-medium">Tracking:</span> {order.tracking_number}
                    </div>
                  )}
                </div>
              </div>

              {order.requested_delivery_date && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="flex items-center text-sm text-gray-600">
                    <Calendar className="h-4 w-4 mr-2" />
                    <span className="font-medium">Requested Delivery Date:</span>
                    <span className="ml-2">
                      {new Date(order.requested_delivery_date).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Purpose and Instructions */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Order Details</h2>
              
              <div className="space-y-4">
                <div>
                  <h3 className="font-medium text-gray-900 mb-2 flex items-center">
                    <FileText className="h-4 w-4 mr-2" />
                    Purpose
                  </h3>
                  <p className="text-sm text-gray-600">{order.purpose}</p>
                </div>

                {order.special_instructions && (
                  <div>
                    <h3 className="font-medium text-gray-900 mb-2">Special Instructions</h3>
                    <p className="text-sm text-gray-600">{order.special_instructions}</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Order Summary and Status */}
          <div className="space-y-6">
            {/* Order Summary */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <CreditCard className="h-5 w-5 mr-2" />
                Order Summary
              </h3>
              
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span>Subtotal:</span>
                  <span>{order.total_cost === 0 ? 'Free' : `GHS ${order.subtotal.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Shipping:</span>
                  <span>{order.total_cost === 0 ? 'Free' : `GHS ${order.shipping_cost.toFixed(2)}`}</span>
                </div>
                <div className="border-t pt-2">
                  <div className="flex justify-between font-semibold">
                    <span>Total:</span>
                    <span>{order.total_cost_display}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Status History */}
            {statusHistory.length > 0 && (
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Status History</h3>
                
                <div className="space-y-3">
                  {statusHistory.map((item, index) => (
                    <div key={item.id} className="flex items-start space-x-3">
                      <div className="flex-shrink-0 mt-1">
                        {getStatusIcon(item.new_status)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-gray-900">
                          {item.previous_status ? 
                            `Changed from ${item.previous_status} to ${item.new_status}` :
                            `Status set to ${item.new_status}`
                          }
                        </div>
                        <div className="text-xs text-gray-500 mt-1">
                          {new Date(item.created_at).toLocaleString()}
                          {item.changed_by_name && ` by ${item.changed_by_name}`}
                        </div>
                        {item.notes && (
                          <div className="text-xs text-gray-600 mt-1">{item.notes}</div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Important Dates */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Important Dates</h3>
              
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Order Placed:</span>
                  <span className="font-medium">{new Date(order.created_at).toLocaleDateString()}</span>
                </div>
                
                {order.approved_at && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">Approved:</span>
                    <span className="font-medium">{new Date(order.approved_at).toLocaleDateString()}</span>
                  </div>
                )}
                
                {order.shipped_at && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">Shipped:</span>
                    <span className="font-medium">{new Date(order.shipped_at).toLocaleDateString()}</span>
                  </div>
                )}
                
                {order.delivered_at && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">Delivered:</span>
                    <span className="font-medium">{new Date(order.delivered_at).toLocaleDateString()}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MaterialOrderDetail;