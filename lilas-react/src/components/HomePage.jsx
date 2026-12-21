import { useMemo, useState } from 'react'
import SeasonSelector from "./SeasonSelector.jsx";
import LookbookImageGallery from "./LookbookImageGallery.jsx";
import LilasHeader from "./LilasHeader.jsx";
import {fetchAllLookbooks, fetchLookbooksByTag, fetchUntaggedLookbooks} from "../helpers/fetchLookbooks.jsx";
import {NON_SEASONAL_LABEL} from "../helpers/lookbookFilters.js";
import {ImageOrListSlider} from "./ImageOrListSlider.jsx";
import LookbookListGallery from "./LookbookListGallery.jsx";

function HomePage() {
    const [selectedSeasons, setSelectedSeasons] = useState([]);
    const [nonSeasonalSelected, setNonSeasonalSelected] = useState(false);
    const [selectedImageOrList, setSelectedImageOrList] = useState('image');

    // Picking a season leaves the non-seasonal view, and the other way round
    const chooseSeasons = (update) => {
        setNonSeasonalSelected(false);
        setSelectedSeasons(update);
    };
    const toggleNonSeasonal = () => {
        setSelectedSeasons([]);
        setNonSeasonalSelected(!nonSeasonalSelected);
    };

    // Nothing selected shows every lookbook, newest first
    let fetchFunctionToUse = fetchAllLookbooks;
    let instruction = "Browse All Lookbooks...";
    if (nonSeasonalSelected) {
        fetchFunctionToUse = fetchUntaggedLookbooks;
        instruction = `Browse ${NON_SEASONAL_LABEL} Lookbooks...`;
    } else if (selectedSeasons.length > 0) {
        fetchFunctionToUse = fetchLookbooksByTag;
        instruction = `Browse ${selectedSeasons.join(', ')} Lookbooks...`;
    }

    // The galleries fetch again whenever this changes, so it must only change with the selection
    const selectedFilter = useMemo(
        () => nonSeasonalSelected ? [NON_SEASONAL_LABEL] : selectedSeasons,
        [nonSeasonalSelected, selectedSeasons]);

    return (
        <div className="main-app-grid">
            <LilasHeader />
            <p className="main-instruction"> Filter Drake's Lookbooks By Season:</p>
            <SeasonSelector
                selectedSeasons={selectedSeasons}
                setSelectedSeasons={chooseSeasons}
                nonSeasonalSelected={nonSeasonalSelected}
                toggleNonSeasonal={toggleNonSeasonal}
            />
            <p className="main-instruction">{instruction}</p>
            <ImageOrListSlider
                selectedImageOrList={selectedImageOrList}
                setSelectedImageOrList={setSelectedImageOrList}
            />
            {selectedImageOrList === 'image' ? (
                <LookbookImageGallery
                    selectedFilter={selectedFilter}
                    fetchFunction={fetchFunctionToUse} />
            ) : (
                <LookbookListGallery
                    selectedFilter={selectedFilter}
                    fetchFunction={fetchFunctionToUse}
                />
            )}
        </div>
    )
}

export default HomePage
