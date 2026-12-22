import {useState} from "react";
import {trackEvent} from "../../helpers/trackEvent.js";

/** One product: photo + title. Opens the product page in a new tab, like lookbooks do. */
export default function ProductCard({product, lookbookName, imageName}) {
    const [photoFailed, setPhotoFailed] = useState(false);
    const title = product.title || product.handle.replace(/-/g, ' ');
    const photo = product.images?.[0];

    const trackClick = () => trackEvent('product_click', {
        product_handle: product.handle,
        product_name: title,
        lookbook_name: lookbookName,
        image_name: imageName,
    });

    return (
        <a className="pv-card"
           href={`/product/${product.handle}`}
           target="_blank"
           rel="noopener noreferrer"
           onClick={trackClick}>
            <span className="pv-card-photo">
                {photo && !photoFailed
                    ? <img src={photo} alt={title} loading="lazy" onError={() => setPhotoFailed(true)}/>
                    : <span className="pv-card-fallback">{title}</span>}
            </span>
            <span className="pv-card-title">{title}</span>
        </a>
    );
}
