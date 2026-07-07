import { categoryListClasses } from "../../constants/componentClasses";
import { formatCategorySeparator } from "../../utils/formatCategorySeparator";

export default function TripCategoryList({ categories, onCategoryClick }) {
  return (
    <p className={categoryListClasses.wrapper}>
      <span className={categoryListClasses.label}>หมวด</span>
      {categories.map((category, categoryIndex) => (
        <span key={category}>
          <button
            type="button"
            className={categoryListClasses.categoryButton}
            onClick={() => onCategoryClick(category)}
          >
            {category}
          </button>
          {formatCategorySeparator(categoryIndex, categories.length)}
        </span>
      ))}
    </p>
  );
}
