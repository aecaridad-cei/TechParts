
export interface Product {
    _id?: string;
    id?: string | number;
    code: string | number;
    name: string;
    category?: string;
    description?: string;
    price: number;
    stock: number;
    compatibleWith?: string[];
    featured?: boolean;
}

export interface UseProductsResult {
    products: Product[];
    isLoading: boolean;
    error: string | null;
    refetch: () => void;
}