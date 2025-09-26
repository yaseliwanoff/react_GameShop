import { Link } from "react-router-dom";
import styles from "./Topbar.module.css";
import { Phone } from "lucide-react";

const Topbar = () => {
  return (
    <div className={`${styles.topbar__background}`}>
      <div className={`container ${styles.topbar__wrapper} mx-auto`}>
        <nav>
          <ul className={styles.topbar__list}>
            <li className={styles.topbar__item}>
              <Link to={"#"} className={styles.topbar__link}>О магазине</Link>
            </li>
            <li className={styles.topbar__item}>
              <Link to={"#"} className={styles.topbar__link}>Отзывы</Link>
            </li>
            <li className={styles.topbar__item}>
              <Link to={"#"} className={styles.topbar__link}>Статьи</Link>
            </li>
            <li className={styles.topbar__item}>
              <Link to={"#"} className={styles.topbar__link}>Работа</Link>
            </li>
            <li className={styles.topbar__item}>
              <Link to={"#"} className={styles.topbar__link}>Ответы на вопросы</Link>
            </li>
            <li className={styles.topbar__item}>
              <Link to={"#"} className={styles.topbar__link}>Контакты</Link>
            </li>
          </ul>
        </nav>
        <a className={`${styles.phone__number} flex items-center gap-2`} href="tel:+79008005040"> <Phone width={20} height={20} /> +7 (900) 800-50-40</a>
      </div>
    </div>
  )
}

export default Topbar;
