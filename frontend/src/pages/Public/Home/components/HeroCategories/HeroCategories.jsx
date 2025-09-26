import style from "./HeroCategories.module.css"

const HeroCategories = () => {
  const categoriesArray = [
    {
      categoryName: "Пополнить Steam аккаунт",
      categoryDesc: "260 товаров",
      categoryColor: "EEEDFF",
    },
    {
      categoryName: "Купить ключи от игр",
      categoryDesc: "750 товаров",
      categoryColor: "FFFAED",
    },
    {
      categoryName: "Купить ключи от игр",
      categoryDesc: "750 товаров",
      categoryColor: "FFFAED",
    },
  ]

  return (
    <section className="container mx-auto">
      <h2 className={style.categories__title}>Выберите свою категорию</h2>
    </section>
  )
}

export default HeroCategories;
