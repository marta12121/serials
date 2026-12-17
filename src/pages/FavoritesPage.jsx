import { useFavorites } from '../context/FavoritesContext';
import { Link, useSearchParams } from 'react-router-dom';
import FavoriteCard from '../components/FavoriteCard';

function FavoritesPage() {
  const { likeSerials, deleteSerials, clearFavorites } = useFavorites();
  const [searchParams, setSearchParams] = useSearchParams();
  const sort = searchParams.get('sort') ?? 'added';
  const onlyWatched = searchParams.get('watched') === 'true';

  const visibleSerials = onlyWatched
    ? likeSerials.filter((serial) => serial.review?.reviewed)
    : likeSerials;

  if (sort === 'rating') {
    visibleSerials.sort((a, b) => b.review.rating - a.review.rating);
  }
  console.log('favorites:', visibleSerials);

  function handleSortChange(e) {
    setSearchParams({ sort: e.target.value }, { replace: true });
  }

  function handleWatchedChange(e) {
    setSearchParams({ sort, watched: e.target.checked }, { replace: true });
  }

  function handleClear() {
    if (window.confirm('Прибрати всі серіали з обраного?')) {
      clearFavorites();
    }
  }

  if (likeSerials.length === 0) {
    return (
      <>
        <h4>Ще нічого не додано</h4>
        <Link className="backButton" to="/">
          Перейти до пошуку
        </Link>
      </>
    );
  }

  return (
    <>
      <div className="favorites-toolbar">
        <label className="favorites-toolbar__label">Сортування</label>
        <select
          className="favorites-toolbar__select"
          value={sort}
          onChange={handleSortChange}
        >
          <option value="added">За датою додавання</option>
          <option value="rating">За моєю оцінкою</option>
        </select>
        <label className="favorites-toolbar__label">
          <input
            type="checkbox"
            checked={onlyWatched}
            onChange={handleWatchedChange}
          />
          Лише переглянуті
        </label>
        <button type="button" className="remove-button" onClick={handleClear}>
          Очистити все
        </button>
      </div>
      <div className="favorites-list">
        {visibleSerials.map((likeSerial, index) => (
          <FavoriteCard
            key={index}
            favorite={likeSerial}
            onRemove={deleteSerials}
          />
        ))}
      </div>
    </>
  );
}
export default FavoritesPage;
