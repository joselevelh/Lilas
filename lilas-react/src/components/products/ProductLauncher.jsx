import {useEffect, useRef, useState} from "react";
import ProductCard from "./ProductCard.jsx";
import {trackEvent} from "../../helpers/trackEvent.js";
import {useEscape, useProducts} from "./productHooks.js";
import "./products.css";

const label = (count) => `${count} ${count === 1 ? 'product' : 'products'}`;

/**
 * The products shown in a lookbook image: overlapping product thumbnails on the photo, and a tray that
 * slides up with the product cards. Renders nothing for images without products, so older lookbooks
 * look exactly as before.
 *
 * Mouse: the thumbnails appear while the photo is hovered. Touch: a tiny dot marks the photo, tapping
 * the photo shows the thumbnails for a few seconds.
 */
export default function ProductLauncher({handles, lookbookName, imageName}) {
    const [open, setOpen] = useState(false);
    const [revealed, setRevealed] = useState(false);  // touch screens: set by tapping the photo
    const hasProducts = handles.length > 0;
    const products = useProducts(handles, hasProducts);  // thumbnails are the hint, so load them up front
    const tray = useRef(null);
    useEscape(open, () => setOpen(false));

    // Touch: the thumbnails fade away again a few seconds after the last tap
    useEffect(() => {
        if (!revealed || open) return;
        const timer = setTimeout(() => setRevealed(false), 3000);
        return () => clearTimeout(timer);
    }, [revealed, open]);

    // Mouse: moving off the photo closes the tray
    useEffect(() => {
        const photo = tray.current?.parentElement;
        if (!photo) return;
        const close = () => setOpen(false);
        photo.addEventListener('mouseleave', close);
        return () => photo.removeEventListener('mouseleave', close);
    }, [hasProducts]);

    if (!hasProducts) return null;

    const avatars = handles.slice(0, 3).map((handle, index) => products[index] ?? {handle});
    const tapPhoto = () => {
        if (open) setOpen(false);
        setRevealed(!open);
    };
    const toggleTray = () => {
        if (!open) trackEvent('product_tray_open', {
            lookbook_name: lookbookName,
            image_name: imageName,
            product_count: handles.length,
        });
        setOpen(!open);
    };

    return (
        <>
            <button className="pv-tap-layer" aria-hidden="true" tabIndex={-1} onClick={tapPhoto}/>
            <button className={`pv-peek-btn ${open || revealed ? 'is-visible' : ''}`} aria-expanded={open}
                    aria-label={`${open ? 'Hide' : 'Show'} ${label(handles.length)} in this photo`}
                    onClick={toggleTray}>
                {avatars.map(product => (
                    <span key={product.handle} className="pv-avatar">
                        {product.images?.[0] && <img src={product.images[0]} alt=""/>}
                    </span>
                ))}
                <span className="pv-peek-label">{open ? 'Hide' : label(handles.length)}</span>
            </button>
            <span className="pv-peek-dot" aria-hidden="true"/>
            <div ref={tray} className={`pv-tray ${open ? 'is-open' : ''}`}>
                <div className="pv-list">
                    {products.length > 0
                        ? products.map(product => (
                            <ProductCard key={product.handle} product={product}
                                         lookbookName={lookbookName} imageName={imageName}/>))
                        : handles.map(handle => <span key={handle} className="pv-skeleton"/>)}
                </div>
            </div>
        </>
    );
}
