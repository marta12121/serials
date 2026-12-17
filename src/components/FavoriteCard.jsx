import { useState } from 'react';
import { Link } from 'react-router-dom';

const NOTE_PREVIEW_LENGTH = 60;

function FavoriteCard({ favorite, onRemove }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const note = favorite?.review?.note;
  const isLongNote = note?.length > NOTE_PREVIEW_LENGTH;

  return (
    <div className="favorite-card">
      {favorite?.image ? (
        <img
          src={favorite.image}
          alt={favorite.name}
          className="favorite-card__poster"
        />
      ) : (
        <div className="poster-placeholder">Постер відсутній</div>
      )}
      <div className="favorite-card__info">
        <Link to={'/series/' + favorite.id}>
          <h3 className="favorite-card__title">{favorite.name}</h3>
        </Link>
        {favorite?.review?.rating ? (
          <div className="review favorite-card__rating">
            ⭐{favorite.review.rating}/10
          </div>
        ) : (
          <div className="review">Оцінка не виставлена</div>
        )}
        {favorite?.review?.reviewed === true ? (
          <div className="review favorite-card__status">Переглянуто</div>
        ) : (
          <div className="review">Ще не переглянуто</div>
        )}
        {note ? (
          <div className="review favorite-card__comment">
            {isExpanded || !isLongNote
              ? note
              : note.slice(0, NOTE_PREVIEW_LENGTH) + '…'}
            {isLongNote && (
              <button
                type="button"
                className="favorite-card__more"
                onClick={() => setIsExpanded((prev) => !prev)}
              >
                {isExpanded ? 'Згорнути' : 'Показати повністю'}
              </button>
            )}
          </div>
        ) : (
          <div className="review">Поки без коментаря</div>
        )}
      </div>
      <button
        type="button"
        className="remove-button"
        aria-label="Видалити з обраного"
        onClick={() => onRemove(favorite.id)}
      >
        Прибрати
      </button>
    </div>
  );
}

export default FavoriteCard;
