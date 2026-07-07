export function formatCategorySeparator(categoryIndex, totalCategories) {
  if (categoryIndex < totalCategories - 2) return ", ";
  if (categoryIndex === totalCategories - 2) return " และ ";
  return "";
}
