import { createContext, useState, useEffect, useRef } from "react";

import {
  createServiceProvider,
  deleteServiceProvider,
  updateServiceProvider,
} from "../services/serviceProvidersService";

import { getPaginated } from "@/services/firebase/firestore";

export const ServicesProvidersContext = createContext({});

export function ServicesProvidersProvider({ children }) {
  const [servicesProviders, setServicesProviders] = useState([]);
  const [cursor, setCursor] = useState(null);
  const [hasMore, setHasMore] = useState(true);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const loadingRef = useRef(false);

  async function loadMore() {
    // Já está carregando mais itens
    if (loadingRef.current) return;

    // Não tem mais nada o que carregar
    if (!hasMore) return;

    loadingRef.current = true;
    setLoading(true);

    try {
      const {
        items,
        nextCursor,
        hasMore: newHasMore,
      } = await getPaginated({
        path: "/prestadores",
        cursor,
        max: 20,
      });

      setCursor(nextCursor);
      setHasMore(newHasMore);

      setServicesProviders((prev) => {
        const next = [...prev, ...items];

        return next;
      });
    } catch (err) {
      console.error("❌ Erro ao carregar prestadores:", err);
      setError(err);
    } finally {
      loadingRef.current = false;
      setLoading(false);
    }
  }

  useEffect(() => {
    loadMore();
  }, []);

  async function addServiceProvider(serviceProvider) {
    try {
      setLoading(true);
      await createServiceProvider(serviceProvider);
      return true;
    } catch (error) {
      console.error("Erro ao criar prestador:", error);
      setError(error);
    } finally {
      setLoading(false);
    }
  }

  async function editServiceProvider(data) {
    try {
      setLoading(true);
      await updateServiceProvider(data.id, data);
      return true;
    } catch (error) {
      console.error("Erro ao editar prestador:", error);
      setError(error);
    } finally {
      setLoading(false);
    }
  }

  async function delServiceProvider(id) {
    try {
      setLoading(true);
      await deleteServiceProvider(id);
      return true;
    } catch (error) {
      console.error("Erro ao excluir prestador:", error);
      setError(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <ServicesProvidersContext.Provider
      value={{
        loadMore,
        cursor,
        hasMore,
        servicesProviders,
        loading,
        error,
        addServiceProvider,
        delServiceProvider,
        editServiceProvider,
      }}
    >
      {children}
    </ServicesProvidersContext.Provider>
  );
}
