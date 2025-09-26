// import styles from "../../Navbar.module.css";
import styles from "./SearchMenu.module.css";
import { Search, X } from "lucide-react";

const SearchMenu = ({ isOpen, searchValue, onSearchChange, onClose }) => {
  if (!isOpen) return null;

  const searchResultData = String(searchValue).length > 0 ? [
    "Игровые аккаунты steam",
    "Ключи от новых игр",
    "Купить vБаксы",
    "Купить подписку на Adobe",
  ] : [];

  return (
    <>
      {/* Затемнение фона */}
      <div 
        className={styles.overlay}
        onClick={onClose}
      ></div>

      {/* Контейнер поиска */}
      <div className={styles.searchContainer}>
        {/* Поле поиска вверху */}
        <div className={styles.searchInputWrapper}>
          <div className={styles.searchInput}>
            <Search width={20} height={20} color="#666" />
            <input 
              type="text"
              placeholder="Поиск среди товаров..."
              value={searchValue}
              onChange={onSearchChange}
              autoFocus
              className={styles.input}
            />
            <button onClick={onClose} className={styles.closeButton}>
              <X width={20} height={20} />
            </button>
          </div>
        </div>

        {/* Плашка с результатами */}
        {searchValue.length > 0 && (
          <div className={styles.resultsPanel}>
            <div className={styles.resultsHeader}>
              <span>Результаты поиска для "{searchValue}"</span>
            </div>
            
            {searchResultData.length > 0 ? (
              <div className={styles.resultsList}>
                {searchResultData.map((result, index) => (
                  <div key={index} className={styles.resultItem}>
                    {result}
                  </div>
                ))}
              </div>
            ) : (
              <div className={styles.noResults}>
                Ничего не найдено
              </div>
            )}
          </div>
        )}

        {/* Плашка с подсказкой когда пусто */}
        {searchValue.length === 0 && (
          <div className={styles.hintPanel}>
            <div className={styles.hintText}>
              Введите название товара...
            </div>
            <div className={styles.popularSearches}>
              <span>Популярные запросы:</span>
              <div className={styles.tags}>
                <span className={styles.tag}>Игровые аккаунты</span>
                <span className={styles.tag}>Ключи от игр</span>
                <span className={styles.tag}>Игровая валюта</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default SearchMenu;
