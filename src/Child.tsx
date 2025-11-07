import { useContext, useState } from "react";
import { transcontext } from "./TransContext";
import type { Transaction } from "./TransContext"; 


const Child: React.FC= () => {
  const { transactions, AddTransaction, DeleteTransaction } = useContext(transcontext);

  const [des, setDes] = useState<string>("");
  const [amnt, setAmnt] = useState<string>("");

  const handleAddition = (e:React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    AddTransaction({
      amount: Number(amnt),
      des: des
    })
    setDes("");
    setAmnt("");
  }
  const getIncome = () => {
    let income = 0;
    for (var i = 0; i < transactions.length; i++) {
      if (transactions[i].amount > 0) {
        income += transactions[i].amount;
      }
    }
    return income;
  }

  const getExpense = () => {
    let expense = 0;
    for (var i = 0; i < transactions.length; i++) {
      if (transactions[i].amount < 0) {
        expense += transactions[i].amount;
      }
    }
    return expense;
  }

  const getBalance = () => {
    return getIncome() + getExpense();
  }

  return (
    <div className="container">
      <h1 className="text-center">Expense Tracker</h1>
      <h3>YOUR BALANCE<br />${getBalance()}</h3>
      <div className="Expense-container">
        <h3>INCOME<br />${getIncome()}</h3>
        <h3>EXPENSE<br />${getExpense()}</h3>
      </div>
      
      <h3>Add New Transaction</h3>
      <hr />
      <form className="transaction-form" onSubmit={handleAddition}>
        <label>
          Text<br />
          <input type="text" placeholder="Enter text..." value={des} onChange={(e) => { setDes(e.target.value) }} required /><br />
        </label>

        <label>
          Amount<br />
          <input type="text" step="any"  placeholder="Enter amount... (use - for expense)" value={amnt} onChange={(e) => { setAmnt(e.target.value) }} required /><br />
        </label>
        <input type="submit" value="Add Transaction" />
      </form>
      <h3>History</h3>
      <hr />
      <ul className="transaction-list">
        {transactions.map((transObj:Transaction, indx:number) => {
          return (
            <li key={indx}>
              <span>{transObj.des}</span>
              <span style={{ marginLeft: "300px" }}>${transObj.amount}</span>
              <button onClick={() => DeleteTransaction(indx)}>❌</button>
            </li>
          )
        })}
      </ul>

    </div>
  )
}


export default Child;