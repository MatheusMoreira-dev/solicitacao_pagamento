import {
  collection,
  getDocs,
  limit,
  query,
  startAfter,
} from "firebase/firestore";

import { db } from "./config";

export async function getPaginated({ path, constraints = [], cursor, max }) {
  const pathRef = collection(db, path);

  const q = query(
    pathRef,
    ...constraints,
    ...(cursor ? [startAfter(cursor)] : []),
    limit(max + 1),
  );

  const snapshot = await getDocs(q);

  const items = snapshot.docs.slice(0, max).map((v) => ({
    id: v.id,
    ...v.data(),
  }));

  const hasMore = snapshot.docs.length > max;

  const nextCursor = hasMore
    ? snapshot.docs[max - 1]
    : (snapshot.docs[snapshot.docs.length - 1] ?? null);

  console.log("📄 Paginação:", {
    recebidos: snapshot.docs.length,
    retornados: items.length,
    hasMore,
    cursor: nextCursor?.id,
  });

  return {
    items,
    nextCursor,
    hasMore,
  };
}
