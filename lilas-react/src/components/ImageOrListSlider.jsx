import {useRef} from "react";

const VIEWS = [
    {value: 'image', label: 'Photos'},
    {value: 'list', label: 'Lookbooks'},
];

/** Photos / Lookbooks: two words, the active one underlined. The arrow keys switch between them. */
export const ImageOrListSlider = ({ selectedImageOrList, setSelectedImageOrList }) => {
    const tabs = useRef(null);

    const onKeyDown = (event) => {
        if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) return;
        event.preventDefault();
        const next = selectedImageOrList === 'image' ? 'list' : 'image';
        setSelectedImageOrList(next);
        tabs.current?.querySelector(`[data-view="${next}"]`)?.focus();
    };

    return (
        <div className={'image-or-list-slider'}>
            <div ref={tabs} className="view-tabs" role="radiogroup" aria-label="View" onKeyDown={onKeyDown}>
                {VIEWS.map(view => {
                    const isActive = view.value === selectedImageOrList;
                    return (
                        <button
                            key={view.value}
                            type="button"
                            role="radio"
                            aria-checked={isActive}
                            data-view={view.value}
                            tabIndex={isActive ? 0 : -1}
                            className={`view-tab ${isActive ? 'is-active' : ''}`}
                            onClick={() => setSelectedImageOrList(view.value)}
                        >
                            {view.label}
                        </button>
                    );
                })}
            </div>
        </div>
    );
};
