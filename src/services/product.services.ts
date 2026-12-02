import { API_CONFIG } from "../data/api.config";
import type { Product } from "../types/product.types";


export async function fetchProducts(signal?: AbortSignal): Promise<Product[]> {
    const response = await fetch(API_CONFIG.PRODUCTS_URL, { signal });


    if (!response.ok) {
        throw new Error(`Error del servidor (HTTP ${response.status})`);
    }


    const data = await response.json();

    if (Array.isArray(data)) {
        return data;
    }

    if (Array.isArray(data?.products)) {
        return data.products;
    }

    if (Array.isArray(data?.data)) {
        return data.data;
    }

throw new Error("Formato de respuesta inesperado desde la API.");
}