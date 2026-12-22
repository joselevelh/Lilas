/**
 * Sends an event to Google Tag Manager's dataLayer. In dev it also logs to the console, so you can see what
 * would be sent without needing GTM. Never throws: tracking must not be able to break the site.
 */
export const trackEvent = (event, params = {}) => {
    try {
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({event, ...params});
        if (import.meta.env.DEV) console.debug('[track]', event, params);
    } catch (error) {
        console.error(error);
    }
};
