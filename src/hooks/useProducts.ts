import { useCallback, useEffect, useState } from "react";
import { fetchProducts } from "../services/product.services";
import type { Product, UseProductsResult } from "../types/product.types";

export function useProducts(): UseProductsResult {

    const [products, setProducts] = useState<Product[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [reloadKey, setReloadKey] = useState<number>(0);

    const refetch = useCallback(() => {
    setReloadKey((prev) => prev + 1);
    }, []);


    useEffect(() => {

        const controller = new AbortController();

        const loadProducts = async () => {
        setIsLoading(true);
        setError(null);
        try {

            const result = await fetchProducts(controller.signal);
            setProducts(result);

        } catch (err) {

            if (err instanceof DOMException && err.name === "AbortError") {
            return;
        }
        
            const message =
                err instanceof Error
                ? err.message
                : "No se pudo conectar con el servidor";
            setError(message);
        } finally {

            if (!controller.signal.aborted) {
                setIsLoading(false);
        }
        }
    }
    loadProducts();

    return () => {
        controller.abort();
    }
}, [reloadKey])


    return { products, isLoading, error, refetch };
}