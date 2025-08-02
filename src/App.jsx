import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { deposit, withdraw } from './Features/Bank';

function App() {
  const balance = useSelector((state) => state.bank.balance);
  const transactions = useSelector((state) => state.bank.transactions);
  const dispatch = useDispatch();
  const [amount, setAmount] = useState(0);

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>🏦 My Bank</h1>
      <h2>Current Balance: ₹{balance}</h2>

      <input 
        type="number" 
        value={amount} 
        onChange={(e) => setAmount(Number(e.target.value))} 
        placeholder="Enter amount"
      />

      <div style={{ marginTop: '10px' }}>
        <button onClick={() => dispatch(deposit(amount))}>
          Deposit
        </button>
        <button onClick={() => dispatch(withdraw(amount))} style={{ marginLeft: '10px' }}>
          Withdraw
        </button>
      </div>

      <h3 style={{ marginTop: '30px' }}>Transaction History</h3>
      <ul>
        {transactions.map((txn, index) => (
          <li key={index}>
            {txn.time} - {txn.type} ₹{txn.amount}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
