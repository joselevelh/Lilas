import {useState} from "react";

/** One product: photo + title. Opens the product page in a new tab, like lookbooks do. */
export default function ProductCard({product}) {
    const [photoFailed, setPhotoFailed] = useState(false);
    const title = product.title || product.handle.replace(/-/g, ' ');
    const photo = product.images?.[0];

    return (
        <a className="pv-card"
           href={`/product/${product.handle}`}
           target="_blank"
           rel="noopener noreferrer">
            <span className="pv-card-photo">
                {photo && !photoFailed
                    ? <img src={photo} alt={title} loading="lazy" onError={() => setPhotoFailed(true)}/>
                    : <span className="pv-card-fallback">{title}</span>}
            </span>
            <span className="pv-card-title">{title}</span>
        </a>
    );
}
