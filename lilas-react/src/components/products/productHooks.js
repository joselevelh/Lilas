import {useEffect, useState} from "react";
import {fetchProducts} from "../../helpers/fetchProducts.jsx";

/** Loads the products for these handles once `enabled` is true. */
export function useProducts(handles, enabled) {
    const [products, setProducts] = useState([]);
    const key = handles.join(',');

    useEffect(() => {
        if (!enabled) return;
        let cancelled = false;
        fetchProducts(handles)
            .then(found => { if (!cancelled) setProducts(found); })
            .catch(error => console.error(error));
        return () => { cancelled = true; };
    }, [key, enabled]);

    return products;
}

/** Calls onEscape when Escape is pressed while `active`. */
export function useEscape(active, onEscape) {
    useEffect(() => {
        if (!active) return;
        const onKey = (event) => { if (event.key === 'Escape') onEscape(); };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [active]);
}
