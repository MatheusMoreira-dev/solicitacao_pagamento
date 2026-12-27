import ExpenseItem from "@/features/expense/components/ExpenseItem";

function ExpensePagination({ expenses, loading, handlePaymentRequest }) {
  return (
    <div className="grid lg:grid-cols-2 gap-4">
      {expenses.map((expense) => (
        <ExpenseItem
          key={expense.id}
          expense={expense}
          handlePaymentRequest={handlePaymentRequest}
        />
      ))}
    </div>
  );
}

export default ExpensePagination;
