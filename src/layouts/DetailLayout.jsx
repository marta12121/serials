import { Link, Outlet } from 'react-router-dom';
import FavoritesLink from '../components/FavoritesLink';
function DetailLayout() {
  return (
    <>
      <div className="header-container">
        <img
          src="https://static.tvmaze.com/images/tvm-header-logo.png"
          alt="Logo"
        />
        <div className="btns-container">
          <FavoritesLink />
          <Link className="backButton" to="/">
            ← На головну
          </Link>
        </div>
      </div>
      <Outlet />
    </>
  );
}

export default DetailLayout;
