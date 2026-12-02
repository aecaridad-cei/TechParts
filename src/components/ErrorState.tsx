interface ErrorStateProps {
    message: string;
    onRetry: () => void;
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
    return (
        <div className="error-state" role="alert">
            <p className="error-kicker">Error de conexión</p>
            <h2>No pudimos cargar el catálogo</h2>
            <p>{message}</p>
            <button type="button" onClick={onRetry} className="retry-button">
                Reintentar conexión
            </button>
        </div>
    );
}