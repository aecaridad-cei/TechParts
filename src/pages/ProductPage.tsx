import { ErrorState } from "../components/ErrorState";
import { LoadingGrid } from "../components/LoadingGrid";
import { ProductCard } from "../components/ProductCard";
import { useProducts } from "../hooks/useProducts";

export function ProductsPage() {
    const { products, isLoading, error, refetch } = useProducts();

    return (
        <main className="storefront">
            <div className="store-shell">
                <header className="site-header">
                    <a className="brand" href="/" aria-label="PixelTech, inicio">
                        <span className="brand-mark">PT</span>
                        <span className="brand-name">
                            PIXEL<span>TECH</span>
                        </span>
                    </a>
                    <div className="header-note">
                        <span className="status-light" aria-hidden="true" />
                        Hardware listo para jugar
                    </div>
                </header>

                <section className="hero" aria-labelledby="hero-title">
                    <div className="hero-copy">
                        <p className="eyebrow">01 / TU TIENDA DE HARDWARE</p>
                        <h1 id="hero-title">
                            Sube de nivel.
                            <br />
                            <span>Pixel a pixel.</span>
                        </h1>
                        <p className="hero-description">
                            Componentes y accesorios para montar un setup a tu medida.
                            El siguiente nivel empieza aquí.
                        </p>
                    </div>
                    <div className="hero-sticker" aria-hidden="true">
                        <span className="sticker-icon" aria-hidden="true">+1</span>
                        <span className="sticker-text">LEVEL<br />UP!</span>
                    </div>
                </section>

                <section aria-labelledby="catalog-title">
                    <div className="catalog-heading">
                        <div>
                            <p className="section-kicker">02 / INVENTARIO</p>
                            <h2 id="catalog-title">Piezas para tu próximo build</h2>
                        </div>
                        {!isLoading && !error && (
                            <span className="product-count">
                                <span className="count-number">{products.length}</span>
                                ARTÍCULOS
                            </span>
                        )}
                    </div>

                    {isLoading && <LoadingGrid />}

                    {!isLoading && error && (
                        <ErrorState message={error} onRetry={refetch} />
                    )}

                    {!isLoading && !error && products.length === 0 && (
                        <p className="empty-state">
                            No hay productos registrados en este momento.
                        </p>
                    )}

                    {!isLoading && !error && products.length > 0 && (
                        <div className="product-grid">
                            {products.map((product, index) => (
                                <ProductCard
                                    key={product._id ?? product.id ?? index}
                                    product={product}
                                    index={index}
                                />
                            ))}
                        </div>
                    )}
                </section>

                <footer className="site-footer">
                    <span>PIXELTECH / HARDWARE PARA SUBIR DE NIVEL</span>
                    <span>POWERED BY PIXELS + SILICON</span>
                </footer>
            </div>
        </main>
    );
}