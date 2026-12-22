import {useState} from "react";
import ProductLauncher from "./products/ProductLauncher.jsx";

export default function ImageContainer({ imageUrl, alt = "Image", season, tags = [], productHandles = [], lookbookName }) {
    const [isLoading, setIsLoading] = useState(true);
    const [hasError, setHasError] = useState(false);

    const handleImageLoad = () => {
        setIsLoading(false);
    };

    const handleImageError = () => {
        setIsLoading(false);
        setHasError(true);
    };

    return (
        <div className="image-container">
            {isLoading && (
                <div className="image-placeholder">
                    <div className="loading-spinner"></div>
                </div>
            )}

            {hasError ? (
                <div className="image-error">
                    <span>Failed to load image</span>
                </div>
            ) : (
                <img
                    src={imageUrl}
                    alt={alt}
                    loading="lazy"
                    decoding="async"
                    className={`rounded-image ${isLoading ? 'loading' : ''}`}
                    onLoad={handleImageLoad}
                    onError={handleImageError}
                />
            )}

            {/* Only renders for images that have products, so older lookbooks look exactly as before */}
            <ProductLauncher handles={productHandles} lookbookName={lookbookName} imageName={imageUrl.split('/').pop()} />

            {/*<div className="image-info">*/}
            {/*    <h3>{alt}</h3>*/}
            {/*    <span className="season-tag">{season}</span>*/}
            {/*    <div className="tags">*/}
            {/*        {tags.map(tag => (*/}
            {/*            <span key={tag} className="tag">{tag}</span>*/}
            {/*        ))}*/}
            {/*    </div>*/}
            {/*</div>*/}
        </div>
    );
}