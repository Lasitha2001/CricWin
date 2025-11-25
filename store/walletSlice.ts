import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';

interface Transaction {
  id: string;
  type: 'deposit' | 'withdraw' | 'bet' | 'win' | 'refund';
  amount: number;
  date: string;
  description: string;
  status: 'completed' | 'pending' | 'failed';
}

interface WalletState {
  balance: number;
  transactions: Transaction[];
  totalDeposits: number;
  totalWithdrawals: number;
  totalBets: number;
  totalWinnings: number;
  isLoading: boolean;
  error: string | null;
}

const initialState: WalletState = {
  balance: 0,
  transactions: [],
  totalDeposits: 0,
  totalWithdrawals: 0,
  totalBets: 0,
  totalWinnings: 0,
  isLoading: false,
  error: null,
};

// Async thunks
export const fetchWalletBalance = createAsyncThunk(
  'wallet/fetchBalance',
  async (userId: number, { rejectWithValue }) => {
    try {
      // TODO: Replace with actual API/database call
      return {
        balance: 1250.50,
        totalDeposits: 2500,
        totalWithdrawals: 1200,
        totalBets: 850,
        totalWinnings: 1800,
      };
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to fetch wallet balance');
    }
  }
);

export const fetchTransactions = createAsyncThunk(
  'wallet/fetchTransactions',
  async (userId: number, { rejectWithValue }) => {
    try {
      // TODO: Replace with actual API/database call
      const mockTransactions: Transaction[] = [
        {
          id: 'txn_1',
          type: 'deposit',
          amount: 500,
          date: '2025-11-24',
          description: 'Account Top Up',
          status: 'completed',
        },
        {
          id: 'txn_2',
          type: 'bet',
          amount: -50,
          date: '2025-11-23',
          description: 'Match Bet - IND vs AUS',
          status: 'completed',
        },
        {
          id: 'txn_3',
          type: 'win',
          amount: 120,
          date: '2025-11-22',
          description: 'Bet Winnings',
          status: 'completed',
        },
        {
          id: 'txn_4',
          type: 'withdraw',
          amount: -200,
          date: '2025-11-21',
          description: 'Withdrawal to Bank',
          status: 'completed',
        },
      ];
      return mockTransactions;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to fetch transactions');
    }
  }
);

export const depositFunds = createAsyncThunk(
  'wallet/deposit',
  async (
    { userId, amount, method }: { userId: number; amount: number; method: string },
    { rejectWithValue }
  ) => {
    try {
      // TODO: Replace with actual payment gateway integration
      const transaction: Transaction = {
        id: `txn_${Date.now()}`,
        type: 'deposit',
        amount,
        date: new Date().toISOString(),
        description: `Deposit via ${method}`,
        status: 'completed',
      };
      return { transaction, newBalance: amount };
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to deposit funds');
    }
  }
);

export const withdrawFunds = createAsyncThunk(
  'wallet/withdraw',
  async (
    { userId, amount, method }: { userId: number; amount: number; method: string },
    { rejectWithValue }
  ) => {
    try {
      // TODO: Replace with actual payment gateway integration
      const transaction: Transaction = {
        id: `txn_${Date.now()}`,
        type: 'withdraw',
        amount: -amount,
        date: new Date().toISOString(),
        description: `Withdrawal via ${method}`,
        status: 'pending',
      };
      return { transaction, newBalance: -amount };
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to withdraw funds');
    }
  }
);

export const processBetPayment = createAsyncThunk(
  'wallet/processBet',
  async (
    { amount, description }: { amount: number; description: string },
    { rejectWithValue }
  ) => {
    try {
      const transaction: Transaction = {
        id: `txn_${Date.now()}`,
        type: 'bet',
        amount: -amount,
        date: new Date().toISOString(),
        description,
        status: 'completed',
      };
      return { transaction, newBalance: -amount };
    } catch (error: any) {
      return rejectWithValue(error.message || 'Insufficient balance');
    }
  }
);

export const processWinnings = createAsyncThunk(
  'wallet/processWinnings',
  async (
    { amount, description }: { amount: number; description: string },
    { rejectWithValue }
  ) => {
    try {
      const transaction: Transaction = {
        id: `txn_${Date.now()}`,
        type: 'win',
        amount,
        date: new Date().toISOString(),
        description,
        status: 'completed',
      };
      return { transaction, newBalance: amount };
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to process winnings');
    }
  }
);

const walletSlice = createSlice({
  name: 'wallet',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    updateBalance: (state, action: PayloadAction<number>) => {
      state.balance = action.payload;
    },
  },
  extraReducers: (builder) => {
    // Fetch balance
    builder
      .addCase(fetchWalletBalance.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchWalletBalance.fulfilled, (state, action) => {
        state.isLoading = false;
        state.balance = action.payload.balance;
        state.totalDeposits = action.payload.totalDeposits;
        state.totalWithdrawals = action.payload.totalWithdrawals;
        state.totalBets = action.payload.totalBets;
        state.totalWinnings = action.payload.totalWinnings;
      })
      .addCase(fetchWalletBalance.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    // Fetch transactions
    builder
      .addCase(fetchTransactions.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchTransactions.fulfilled, (state, action) => {
        state.isLoading = false;
        state.transactions = action.payload;
      })
      .addCase(fetchTransactions.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    // Deposit
    builder
      .addCase(depositFunds.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(depositFunds.fulfilled, (state, action) => {
        state.isLoading = false;
        state.balance += action.payload.newBalance;
        state.totalDeposits += action.payload.newBalance;
        state.transactions.unshift(action.payload.transaction);
      })
      .addCase(depositFunds.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    // Withdraw
    builder
      .addCase(withdrawFunds.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(withdrawFunds.fulfilled, (state, action) => {
        state.isLoading = false;
        state.balance += action.payload.newBalance;
        state.totalWithdrawals += Math.abs(action.payload.newBalance);
        state.transactions.unshift(action.payload.transaction);
      })
      .addCase(withdrawFunds.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    // Process bet
    builder
      .addCase(processBetPayment.fulfilled, (state, action) => {
        state.balance += action.payload.newBalance;
        state.totalBets += Math.abs(action.payload.newBalance);
        state.transactions.unshift(action.payload.transaction);
      });

    // Process winnings
    builder
      .addCase(processWinnings.fulfilled, (state, action) => {
        state.balance += action.payload.newBalance;
        state.totalWinnings += action.payload.newBalance;
        state.transactions.unshift(action.payload.transaction);
      });
  },
});

export const { clearError, updateBalance } = walletSlice.actions;
export default walletSlice.reducer;
