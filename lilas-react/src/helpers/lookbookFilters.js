// What the button for lookbooks without a season tag is called (shown in capitals on the button)
export const NON_SEASONAL_LABEL = 'collabs & perennials';

// Lookbooks are tagged 'fall' by hand and 'autumn' by the scraper (from the title), so the FALL button needs both
const SEASON_TAGS = {fall: ['fall', 'autumn']};

/** The tags to search for the selected season buttons, e.g. ['fall', 'winter'] -> ['fall', 'autumn', 'winter'] */
export const tagsForSeasons = (seasons) => seasons.flatMap(season => SEASON_TAGS[season] ?? [season]);
