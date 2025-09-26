import styles from "./HeaderButtons.module.css"

const HeaderButtons = ({ text, icon: IconComponent }) => {
  return (
    <button className={styles.header__button}>
      {IconComponent && <IconComponent size={24} className={styles.icon} />}
      {text && <span className={styles.text}>{text}</span>}
    </button>
  )
}

export default HeaderButtons;
