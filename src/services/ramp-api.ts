import * as SecureStore from 'expo-secure-store';

const RAMP_API_BASE = 'https://api.ramp.com';

export interface RampTransaction {
  id: string;
  amount: number;
  currency: string;
  merchant_name: string;
  description: string;
  date: string;
  category: string;
  receipt_url?: string;
  card_holder: {
    id: string;
    name: string;
    email: string;
  };
  status: 'pending' | 'approved' | 'declined' | 'reimbursed';
}

export interface RampUser {
  id: string;
  name: string;
  email: string;
  role: string;
  department: string;
}

export interface RampCard {
  id: string;
  last_four: string;
  name: string;
  status: 'active' | 'inactive' | 'suspended';
  spending_limit: number;
  available_balance: number;
}

class RampAPI {
  private apiKey: string | null = null;

  async initialize() {
    this.apiKey = await SecureStore.getItemAsync('ramp_api_key');
    if (!this.apiKey) {
      throw new Error('Ramp API key not found. Please authenticate first.');
    }
  }

  async setApiKey(apiKey: string) {
    await SecureStore.setItemAsync('ramp_api_key', apiKey);
    this.apiKey = apiKey;
  }

  async clearApiKey() {
    await SecureStore.deleteItemAsync('ramp_api_key');
    this.apiKey = null;
  }

  private async makeRequest(endpoint: string, options: RequestInit = {}) {
    if (!this.apiKey) {
      await this.initialize();
    }

    const response = await fetch(`${RAMP_API_BASE}${endpoint}`, {
      ...options,
      headers: {
        'Authorization': `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });

    if (!response.ok) {
      throw new Error(`Ramp API Error: ${response.status} ${response.statusText}`);
    }

    return response.json();
  }

  async getCurrentUser(): Promise<RampUser> {
    return this.makeRequest('/v1/user');
  }

  async getTransactions(filters?: {
    start_date?: string;
    end_date?: string;
    status?: string;
    user_id?: string;
  }): Promise<RampTransaction[]> {
    const params = new URLSearchParams();
    if (filters?.start_date) params.append('start_date', filters.start_date);
    if (filters?.end_date) params.append('end_date', filters.end_date);
    if (filters?.status) params.append('status', filters.status);
    if (filters?.user_id) params.append('user_id', filters.user_id);

    const response = await this.makeRequest(`/v1/transactions?${params.toString()}`);
    return response.data || [];
  }

  async getCards(): Promise<RampCard[]> {
    const response = await this.makeRequest('/v1/cards');
    return response.data || [];
  }

  async createExpense(expense: {
    amount: number;
    currency: string;
    description: string;
    category: string;
    date: string;
    receipt_url?: string;
  }) {
    return this.makeRequest('/v1/expenses', {
      method: 'POST',
      body: JSON.stringify(expense),
    });
  }

  async updateExpenseApproval(expenseId: string, status: 'approved' | 'declined', notes?: string) {
    return this.makeRequest(`/v1/expenses/${expenseId}/approval`, {
      method: 'PUT',
      body: JSON.stringify({ status, notes }),
    });
  }

  async uploadReceipt(file: Blob, transactionId: string) {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('transaction_id', transactionId);

    return this.makeRequest('/v1/receipts', {
      method: 'POST',
      body: formData,
      headers: {
        'Authorization': `Bearer ${this.apiKey}`,
      },
    });
  }
}

export const rampAPI = new RampAPI();

// Mock data for development/demo purposes
export const mockTransactions: RampTransaction[] = [
  {
    id: '1',
    amount: 45.67,
    currency: 'USD',
    merchant_name: 'Uber',
    description: 'Ride to airport',
    date: '2024-01-15T10:30:00Z',
    category: 'Transportation',
    card_holder: {
      id: 'user1',
      name: 'John Doe',
      email: 'john@company.com',
    },
    status: 'pending',
  },
  {
    id: '2',
    amount: 125.50,
    currency: 'USD',
    merchant_name: 'Marriott Hotels',
    description: 'Business trip accommodation',
    date: '2024-01-14T16:00:00Z',
    category: 'Lodging',
    card_holder: {
      id: 'user1',
      name: 'John Doe',
      email: 'john@company.com',
    },
    status: 'approved',
    receipt_url: 'https://example.com/receipt1.pdf',
  },
  {
    id: '3',
    amount: 78.90,
    currency: 'USD',
    merchant_name: 'Delta Airlines',
    description: 'Flight meals',
    date: '2024-01-13T08:15:00Z',
    category: 'Meals',
    card_holder: {
      id: 'user1',
      name: 'John Doe',
      email: 'john@company.com',
    },
    status: 'pending',
  },
];

export const mockUser: RampUser = {
  id: 'user1',
  name: 'John Doe',
  email: 'john@company.com',
  role: 'Employee',
  department: 'Engineering',
};