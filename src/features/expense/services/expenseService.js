import {
  serverTimestamp,
  collection,
  addDoc,
  query,
  where,
  orderBy,
  onSnapshot,
  getDocs,
} from "firebase/firestore";

import { db } from "@/services/firebase/config";

const expensesRef = collection(db, "despesas");

export async function createExpense(expense) {
  const docRef = await addDoc(expensesRef, {
    createdAt: serverTimestamp(),
    lastUpdate: serverTimestamp(),
    ...expense,
    status: "pendente",
  });

  return {
    id: docRef.id,
    ...expense,
  };
}

export async function getExpenses({ filters }) {
  const constraints = [];

  if (filters?.status) constraints.push(where("status", "==", filters.status));

  const q = query(expensesRef, ...constraints);
  const snapshot = await getDocs(q);
  snapshot.docs.forEach((doc) => console.log(doc));
}

// Escuta todos os itens de um determinado status
export function listenExpenses({ status, onChange, onError }) {
  const constraints = [orderBy("lastUpdate", "desc")];

  const q = query(expensesRef, ...constraints);

  return onSnapshot(
    q,
    (snapshot) => {
      const expenses = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      console.log(expenses);

      onChange(expenses);
    },
    onError,
  );
}
