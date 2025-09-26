import styles from "./HeroBanner.module.css";

const HeroBanner = () => {
  return (
    <section className="container mx-auto">
      <div className={styles.hero__block}>
        <span className={`${styles.resale} backdrop-blur-lg bg-white/30`}>
          Распродажа
        </span>
        <h1 className={styles["hero__block--title"]}>Распродажа ключей от игр</h1>
        <div className={styles.description}>
          <p>
            На нашем сайте теперь действует горячая распродажа ключей от игр со скидкой до 25% !
          </p>
        </div>
        <button className={styles["start__buy--btn"]}>Начать покупки</button>
      </div>
    </section>
  )
}

export default HeroBanner;
