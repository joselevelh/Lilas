/**
 * Url of a lookbook's page. The page gets its images (and which of them have products) from the url,
 * since lookbooks are opened in a new tab.
 * productHandlesByImage: for each image, the handles of its products ([] when it has none).
 */
export const lookbookUrl = (lookbookName, images, productHandlesByImage = []) => {
    const imagesParam = encodeURIComponent(JSON.stringify(images));
    // Product handles by image position, only for images that have products (keeps the url short)
    const productsByIndex = {};
    productHandlesByImage.forEach((handles, index) => {
        if (handles.length > 0) productsByIndex[index] = handles;
    });
    const productsParam = encodeURIComponent(JSON.stringify(productsByIndex));
    return `/lookbook/${lookbookName}?images=${imagesParam}&products=${productsParam}`;
};
