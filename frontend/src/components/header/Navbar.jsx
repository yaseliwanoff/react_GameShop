import { useState, useEffect } from "react";
import styles from "./Navbar.module.css";
import { Link } from "react-router-dom";
import { Menu, Search, User, BookA, ShoppingCart } from "lucide-react";
import HeaderButtons from "./components/HeaderButtons";
import MenuBurger from "../../assets/icons/menu.png";
import SearchMenu from "./components/SearchMenu/SearchMenu";

const Navbar = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 960);
  const [isSearchMenuOpen, setIsSearchMenuOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [isCatalogMenuOpen, setIsCatalogMenuOpen] = useState(false);
  
  const buttons = [
    {
      icons: User,
      text: "Войти"
    },
    {
      icons: BookA,
      text: "Заказы"
    },
    {
      icons: ShoppingCart,
      text: "Корзина"
    },
  ];

  useEffect(() => {
    const handleResizeWindow = () => {
      setIsMobile(window.innerWidth <= 960);
    };

    window.addEventListener('resize', handleResizeWindow);
    return () => window.removeEventListener('resize', handleResizeWindow);
  }, []);

  const handleSearchClick = () => {
    setIsSearchMenuOpen(!isSearchMenuOpen);
  }

  const handleSearchChange = (event) => {
    setSearchValue(event.target.value);
  }

  const handleCloseSearch = () => {
    setIsSearchMenuOpen(false)
    setSearchValue("");
  }

  const handleCatalogMenuOpen = () => {
    setIsCatalogMenuOpen(!isCatalogMenuOpen);
  }

  return (
    <div className={`container ${styles.navbar} mx-auto`}>
      {isMobile && (
        <button className={styles.navbar__btn}>
          <img className={styles["burger__menu--icon"]} src={MenuBurger} alt="burger menu" />
        </button>
      )}
      <Link className="text-[24px] font-semibold">JustPress [X]</Link>
      <button className={styles.catalog__btn}>
        <Menu />
        Каталог
      </button>

      <div className={styles.navbar__search} onClick={handleSearchClick}>
        <input 
          className={styles["navbar__search--input"]} 
          placeholder="Поиск среди товаров..." 
          type="text"
          value={searchValue}
          onChange={handleSearchChange}
        />
        <button className={styles["navbar__search--btn"]}>
          <Search width={19} height={19} color="black" />
        </button>
      </div>
      
      <SearchMenu
        isOpen={isSearchMenuOpen}
        searchValue={searchValue}
        onClose={handleCloseSearch}
        onSearchChange={handleSearchChange}
      />

      <div className={styles.header__buttons}>
        {buttons.map((item, key) => (
          <HeaderButtons
            key={key}
            icon={item.icons}
            text={item.text}
          />
        ))}
      </div>
    </div>
  )
}

export default Navbar;
