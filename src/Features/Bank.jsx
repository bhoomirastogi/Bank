import { createSlice } from '@reduxjs/toolkit';

const bankSlice = createSlice({
  name: 'bank',
  initialState: {
    balance: 5000,
    transactions: []
  },
  reducers: {
    deposit: (state, action) => {
      state.balance += action.payload;
      state.transactions.push({
        type: 'Deposit',
        amount: action.payload,
        time: new Date().toLocaleString()
      });
    },
    withdraw: (state, action) => {
      if (state.balance >= action.payload) {
        state.balance -= action.payload;
        state.transactions.push({
          type: 'Withdraw',
          amount: action.payload,
          time: new Date().toLocaleString()
        });
      } else {
        alert("Insufficient funds!");
      }
    }
  }
});

export const { deposit, withdraw } = bankSlice.actions;
export default bankSlice.reducer;
