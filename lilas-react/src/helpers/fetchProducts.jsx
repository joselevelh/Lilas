import {baseUrl} from "./fetchLookbooks.jsx";

const productCache = new Map();  // handle -> promise of the product, so a product shown on many images is fetched once

/** Handles of the products shown with one lookbook image ([] when it has none, like every older lookbook). */
export const getProductHandles = (lookbook, imageUrl) =>
    lookbook.product_links?.find(link => link.image === imageUrl)?.products ?? [];

const fetchProductsFromApi = async (handles) => {
    const params = new URLSearchParams();
    handles.forEach(handle => params.append('handles', handle));
    const response = await fetch(`${baseUrl}/products/?${params.toString()}`);
    if (!response.ok) throw new Error(`Failed to fetch products: ${response.status}`);
    return response.json();
};

export const fetchProducts = async (handles) => {
    const toFetch = handles.filter(handle => !productCache.has(handle));
    if (toFetch.length > 0) {
        // One request for the handles nobody has asked for yet; photos asking for the same product share it
        const request = fetchProductsFromApi(toFetch);
        toFetch.forEach(handle => {
            productCache.set(handle, request.then(products => products.find(product => product.handle === handle)));
            request.catch(() => productCache.delete(handle));  // let a later call try again
        });
    }
    const products = await Promise.all(handles.map(handle => productCache.get(handle)));
    return products.filter(Boolean);
};

/** The lookbook photos that show a product, grouped by lookbook: [{lookbook, photos: [imageUrl, ...]}] */
export const fetchProductAppearances = async (handle) => {
    const lookbooks = [];
    let cursor = '';
    for (let page = 0; page < 10; page++) {  // 10 pages of 20 lookbooks is far more than any product is in
        const params = new URLSearchParams({limit: 20});
        if (cursor) params.append('cursor', cursor);
        const response = await fetch(`${baseUrl}/products/${handle}/lookbooks?${params.toString()}`);
        if (!response.ok) throw new Error(`Failed to fetch lookbooks for ${handle}: ${response.status}`);
        const data = await response.json();
        lookbooks.push(...data.lookbooks_list);
        if (!data.has_more) break;
        cursor = data.next_cursor;
    }
    return lookbooks
        .map(lookbook => ({
            lookbook,
            photos: (lookbook.product_links ?? [])
                .filter(link => link.products.includes(handle))
                .map(link => link.image),
        }))
        .filter(group => group.photos.length > 0);
};
