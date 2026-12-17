import { Link } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';

function FavoritesLink() {
  const { likeSerials } = useFavorites();
  return (
    <Link className="favourite" to="/favourites">
      ♥{' '}
      {likeSerials.length && (
        <span className="favourite__count">{likeSerials.length}</span>
      )}
    </Link>
  );
}

export default FavoritesLink;
