import { useNavigate } from 'react-router-dom';
import { lookbookUrl } from '../helpers/lookbookUrl.js';

export default function ListItemContainer({thumbnailUrl, lookbookName, images, productHandlesByImage = []}) {
    const displayName = lookbookName.replace(/-/g, ' ');
    const navigate = useNavigate();

    const handleClick = () => {
        // Open the lookbook in a new tab
        window.open(lookbookUrl(lookbookName, images, productHandlesByImage), '_blank');
    };

    return (
        <div className={'list-item-container'} onClick={handleClick} style={{cursor: 'pointer'}}>
            <img className={'list-item-thumbnail'} src={thumbnailUrl} alt={lookbookName}/>
            <div className={'list-item-content'}>
                <h3 className={'list-item-title'}>{displayName}</h3>
            </div>
        </div>
    );
}