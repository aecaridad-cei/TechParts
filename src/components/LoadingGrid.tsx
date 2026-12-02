export function LoadingGrid() {
    return (
        <div role="status" aria-label="Cargando productos" className="product-grid">
            {Array.from({ length: 8 }).map((_, index) => (
                <div key={index} className="loading-card">
                    <div className="skeleton skeleton-art" />
                    <div className="skeleton skeleton-line" />
                    <div className="skeleton skeleton-line short" />
                    <div className="skeleton skeleton-line" />
                </div>
            ))}
        </div>
    );
}