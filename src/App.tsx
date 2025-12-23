import ExpenseList from "../src/expenseList";
import AddExpense from "../src/addExpense";
import Header from "../src/header";
import { useEffect, useState } from "react";
import type { expense } from "./types";

function App() {
  const [expenses, setExpenses] = useState<expense[]>([]);

  const fetchExpenses = async () => {
    try {
      const response = await fetch("http://localhost:4000/expenses");
      const data = await response.json();
      setExpenses(data);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    fetchExpenses();
  }, []);

  return (
    <>
      <Header />
      <AddExpense onUpdate={fetchExpenses} />
      <ExpenseList expenses={expenses} onReset={fetchExpenses} />
    </>
  );
}

export default App;
