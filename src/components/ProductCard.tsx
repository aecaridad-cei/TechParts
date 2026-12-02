import type { Product } from "../types/product.types";
import { ProductArtwork } from "./ProductArtwork";

interface ProductCardProps {
    product: Product;
    index: number;
}

export function ProductCard({ product, index }: ProductCardProps) {
    const formattedPrice = new Intl.NumberFormat("es-ES", {
        style: "currency",
        currency: "EUR",
    }).format(product.price);
    const hasStock = product.stock === undefined || product.stock > 0;

    return (
        <article className="product-card">
            <div className="product-art-wrap">
                <ProductArtwork product={product} />
                <span className="art-index">ITEM {String(index + 1).padStart(3, "0")}</span>
                <span className="category-tag">{product.category || "COMPONENTE PC"}</span>
            </div>
            <div className="product-info">
                <p className="product-code">REF. {product.code}</p>
                <h3 className="product-name">{product.name}</h3>
                {product.description && (
                    <p className="product-description">{product.description}</p>
                )}
                <div className="product-meta">
                    <span className="product-price">{formattedPrice}</span>
                    <span className={`stock-status${hasStock ? "" : " is-out"}`}>
                        {product.stock !== undefined
                            ? hasStock
                                ? `${product.stock} EN STOCK`
                                : "AGOTADO"
                            : "DISPONIBLE"}
                    </span>
                </div>
            </div>
        </article>
    );
}