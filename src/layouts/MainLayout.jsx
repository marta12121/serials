import SearchBar from '../components/SearchBar';
import { Outlet } from 'react-router-dom';
import FavoritesLink from '../components/FavoritesLink';

function MainLayout() {
  return (
    <>
      <div className="header-container">
        <img
          src="https://static.tvmaze.com/images/tvm-header-logo.png"
          alt="Logo"
        />
        <div className="btns-container">
          <FavoritesLink />
          <SearchBar />
        </div>
      </div>

      <Outlet />
    </>
  );
}

export default MainLayout;
