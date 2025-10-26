// Donation API service functions

export interface DonationData {
  amount: number;
  donation_type: 'one-time' | 'monthly';
  payment_method: 'card' | 'mobile-money' | 'bank-transfer';
  donor_first_name?: string;
  donor_last_name?: string;
  donor_email?: string;
  donor_phone?: string;
  is_anonymous: boolean;
  dedication_type: 'none' | 'honor' | 'memory';
  dedication_name?: string;
  dedication_message?: string;
  send_updates: boolean;
  campaign?: string;
}

export interface SubscriptionData {
  amount: number;
  frequency: 'monthly' | 'quarterly' | 'annually';
  payment_method: 'card' | 'mobile-money' | 'bank-transfer';
  donor_first_name?: string;
  donor_last_name?: string;
  donor_email?: string;
  donor_phone?: string;
  is_anonymous: boolean;
  dedication_type: 'none' | 'honor' | 'memory';
  dedication_name?: string;
  dedication_message?: string;
  send_updates: boolean;
  campaign?: string;
}

export interface Donation {
  id: string;
  amount: number;
  donation_type: 'one-time' | 'monthly';
  payment_method: string;
  status: string;
  donor_display_name: string;
  created_at: string;
  updated_at: string;
}

export interface Subscription {
  id: string;
  amount: number;
  frequency: 'monthly' | 'quarterly' | 'annually';
  status: 'active' | 'paused' | 'cancelled';
  donor_display_name: string;
  next_payment_date: string;
  total_donated: number;
  annual_amount: number;
  created_at: string;
}

const API_BASE = '/api/donations';

// Get CSRF token for Django
const getCSRFToken = (): string => {
  const cookies = document.cookie.split(';');
  for (let cookie of cookies) {
    const [name, value] = cookie.trim().split('=');
    if (name === 'csrftoken') {
      return value;
    }
  }
  return '';
};

// Create a donation
export const createDonation = async (donationData: DonationData): Promise<Donation> => {
  const response = await fetch(`${API_BASE}/api/donations/`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-CSRFToken': getCSRFToken(),
    },
    credentials: 'include',
    body: JSON.stringify(donationData),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Failed to create donation');
  }

  return response.json();
};

// Create a subscription
export const createSubscription = async (subscriptionData: SubscriptionData): Promise<Subscription> => {
  const response = await fetch(`${API_BASE}/api/subscriptions/`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-CSRFToken': getCSRFToken(),
    },
    credentials: 'include',
    body: JSON.stringify(subscriptionData),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Failed to create subscription');
  }

  return response.json();
};

// Get user's subscriptions
export const getUserSubscriptions = async (): Promise<Subscription[]> => {
  const response = await fetch(`${API_BASE}/api/subscriptions/?my_subscriptions=true`, {
    credentials: 'include',
  });

  if (!response.ok) {
    throw new Error('Failed to fetch subscriptions');
  }

  const data = await response.json();
  return data.results || [];
};

// Get user's donations
export const getUserDonations = async (): Promise<Donation[]> => {
  const response = await fetch(`${API_BASE}/api/donations/?my_donations=true`, {
    credentials: 'include',
  });

  if (!response.ok) {
    throw new Error('Failed to fetch donations');
  }

  const data = await response.json();
  return data.results || [];
};

// Pause a subscription
export const pauseSubscription = async (subscriptionId: string): Promise<Subscription> => {
  const response = await fetch(`${API_BASE}/api/subscriptions/${subscriptionId}/pause/`, {
    method: 'POST',
    headers: {
      'X-CSRFToken': getCSRFToken(),
    },
    credentials: 'include',
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Failed to pause subscription');
  }

  return response.json();
};

// Resume a subscription
export const resumeSubscription = async (subscriptionId: string): Promise<Subscription> => {
  const response = await fetch(`${API_BASE}/api/subscriptions/${subscriptionId}/resume/`, {
    method: 'POST',
    headers: {
      'X-CSRFToken': getCSRFToken(),
    },
    credentials: 'include',
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Failed to resume subscription');
  }

  return response.json();
};

// Cancel a subscription
export const cancelSubscription = async (subscriptionId: string): Promise<Subscription> => {
  const response = await fetch(`${API_BASE}/api/subscriptions/${subscriptionId}/cancel/`, {
    method: 'POST',
    headers: {
      'X-CSRFToken': getCSRFToken(),
    },
    credentials: 'include',
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Failed to cancel subscription');
  }

  return response.json();
};

// Get donation summary statistics
export const getDonationSummary = async () => {
  const response = await fetch(`${API_BASE}/api/donations/summary/`, {
    credentials: 'include',
  });

  if (!response.ok) {
    throw new Error('Failed to fetch donation summary');
  }

  return response.json();
};

// Create payment intent
export const createPaymentIntent = async (paymentData: {
  amount: number;
  payment_method: string;
  donation_type: string;
}) => {
  const response = await fetch(`${API_BASE}/api/donations/create_payment_intent/`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-CSRFToken': getCSRFToken(),
    },
    credentials: 'include',
    body: JSON.stringify(paymentData),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Failed to create payment intent');
  }

  return response.json();
};

// Alternative giving methods interfaces and functions

export interface GivingInquiryData {
  name: string;
  email: string;
  phone?: string;
  inquiry_type: 'stock' | 'planned' | 'corporate' | 'memorial' | 'workplace' | 'fundraising' | 'general';
  message: string;
}

export interface StockDonationData {
  stock_symbol: string;
  stock_name: string;
  stock_type: 'stock' | 'bond' | 'mutual_fund' | 'etf' | 'other';
  number_of_shares: number;
  estimated_value: number;
  donor_first_name?: string;
  donor_last_name?: string;
  donor_email?: string;
  donor_phone?: string;
  is_anonymous: boolean;
  broker_name?: string;
  broker_contact?: string;
  account_number?: string;
  dedication_type: 'none' | 'honor' | 'memory';
  dedication_name?: string;
  dedication_message?: string;
}

export interface PlannedGiftData {
  gift_type: 'bequest' | 'trust' | 'annuity' | 'life_insurance' | 'retirement_plan' | 'other';
  estimated_value?: number;
  percentage_of_estate?: number;
  donor_first_name?: string;
  donor_last_name?: string;
  donor_email?: string;
  donor_phone?: string;
  is_anonymous: boolean;
  attorney_name?: string;
  attorney_contact?: string;
  document_date?: string;
  recognition_preference: 'anonymous' | 'name_only' | 'full_recognition';
  dedication_type: 'none' | 'honor' | 'memory';
  dedication_name?: string;
  dedication_message?: string;
}

export interface CorporatePartnershipData {
  company_name: string;
  company_website?: string;
  company_size?: 'small' | 'medium' | 'large';
  primary_contact_name: string;
  primary_contact_title?: string;
  primary_contact_email: string;
  primary_contact_phone?: string;
  partnership_type: 'sponsorship' | 'employee_giving' | 'matching_gifts' | 'cause_marketing' | 'pro_bono' | 'other';
  annual_commitment?: number;
  partnership_duration?: number;
  benefits_provided?: string;
}

// Submit a giving inquiry
export const submitGivingInquiry = async (inquiryData: GivingInquiryData): Promise<{ message: string }> => {
  const response = await fetch(`${API_BASE}/api/giving-inquiries/`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-CSRFToken': getCSRFToken(),
    },
    credentials: 'include',
    body: JSON.stringify(inquiryData),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Failed to submit inquiry');
  }

  return response.json();
};

// Create a stock donation inquiry
export const createStockDonation = async (stockData: StockDonationData): Promise<any> => {
  const response = await fetch(`${API_BASE}/api/stock-donations/`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-CSRFToken': getCSRFToken(),
    },
    credentials: 'include',
    body: JSON.stringify(stockData),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Failed to create stock donation');
  }

  return response.json();
};

// Create a planned gift inquiry
export const createPlannedGift = async (giftData: PlannedGiftData): Promise<any> => {
  const response = await fetch(`${API_BASE}/api/planned-gifts/`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-CSRFToken': getCSRFToken(),
    },
    credentials: 'include',
    body: JSON.stringify(giftData),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Failed to create planned gift');
  }

  return response.json();
};

// Create a corporate partnership inquiry
export const createCorporatePartnership = async (partnershipData: CorporatePartnershipData): Promise<any> => {
  const response = await fetch(`${API_BASE}/api/corporate-partnerships/`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-CSRFToken': getCSRFToken(),
    },
    credentials: 'include',
    body: JSON.stringify(partnershipData),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Failed to create corporate partnership');
  }

  return response.json();
};

// Get user's stock donations
export const getUserStockDonations = async (): Promise<any[]> => {
  const response = await fetch(`${API_BASE}/api/stock-donations/?my_donations=true`, {
    credentials: 'include',
  });

  if (!response.ok) {
    throw new Error('Failed to fetch stock donations');
  }

  const data = await response.json();
  return data.results || [];
};

// Get user's planned gifts
export const getUserPlannedGifts = async (): Promise<any[]> => {
  const response = await fetch(`${API_BASE}/api/planned-gifts/?my_gifts=true`, {
    credentials: 'include',
  });

  if (!response.ok) {
    throw new Error('Failed to fetch planned gifts');
  }

  const data = await response.json();
  return data.results || [];
};