import {useEffect, useState} from "react";
import {useParams} from "react-router-dom";
import LilasHeader from "./LilasHeader.jsx";
import ImageContainer from "./ImageContainer.jsx";
import {fetchProductAppearances, fetchProducts, getProductHandles} from "../helpers/fetchProducts.jsx";
import {lookbookUrl} from "../helpers/lookbookUrl.js";

/** A product: its photos, then every lookbook photo that shows it, grouped under the lookbook's name. */
export default function ProductPage() {
    const {handle} = useParams();
    const [product, setProduct] = useState(null);
    const [appearances, setAppearances] = useState([]);

    useEffect(() => {
        fetchProducts([handle]).then(found => setProduct(found[0] ?? null)).catch(console.error);
        fetchProductAppearances(handle).then(setAppearances).catch(console.error);
    }, [handle]);

    return (
        <div>
            <LilasHeader/>
            <h1>{product?.title ?? handle.replace(/-/g, ' ')}</h1>
            <div className="gallery-grid">
                {product?.images.map(url => <img key={url} src={url} alt="" style={{maxHeight: '60vh'}}/>)}
            </div>

            {appearances.length > 0 && (
                <section className="pv-seen-in">
                    <h2 className="main-instruction">Seen in</h2>
                    {appearances.map(({lookbook, photos}) => (
                        <div key={lookbook.lookbook_name} className="pv-seen-in-lookbook">
                            <h3>
                                <a href={lookbookUrl(
                                    lookbook.lookbook_name,
                                    lookbook.images,
                                    lookbook.images.map(imageUrl => getProductHandles(lookbook, imageUrl)))}
                                   target="_blank"
                                   rel="noopener noreferrer">
                                    {lookbook.lookbook_name.replace(/-/g, ' ')}
                                </a>
                            </h3>
                            <div className="gallery-grid">
                                {photos.map(imageUrl => (
                                    <ImageContainer
                                        key={imageUrl}
                                        imageUrl={imageUrl}
                                        alt={`${lookbook.lookbook_name} photo with ${product?.title ?? handle}`}
                                        productHandles={getProductHandles(lookbook, imageUrl)}
                                        lookbookName={lookbook.lookbook_name}
                                    />
                                ))}
                            </div>
                        </div>
                    ))}
                </section>
            )}
        </div>
    );
}
