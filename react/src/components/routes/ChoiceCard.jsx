import { Link } from 'react-router-dom';
import FallbackImage from './FallbackImage';

// A clickable card for a trip type (Step 1) or a region (Step 2).
// card: { to, title, subtitle, areas, season, image, backupImage }; areas and
// season are only used for regions. The image is decorative because the
// title already says what the card is.
export default function ChoiceCard({ card }) {
  return (
    <li>
      <Link className="card" to={card.to} state={{ fromStep: true }}>
        <FallbackImage src={card.image} backupSrc={card.backupImage} alt="" />
        <span className="card-body">
          <span className="card-title">{card.title}</span>
          <span className="card-sub">{card.subtitle}</span>
          {card.areas && <span className="card-areas">{card.areas}</span>}
          {card.season && <span className="season">Best time: {card.season}</span>}
        </span>
      </Link>
    </li>
  );
}
