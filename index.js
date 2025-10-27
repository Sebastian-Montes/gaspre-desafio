import fs from "fs";

const data = JSON.parse(fs.readFileSync("./test.json", "utf8"));

function getCategoryFullPath(category, prefix = "") {
  const currentPath = prefix ? `${prefix}/${category.name}` : category.name;
  if (!category.subcategories || category.subcategories.length === 0) {
    return [currentPath];
  }
  return category.subcategories.flatMap((subcat) =>
    getCategoryFullPath(subcat, currentPath)
  );
}

function findCategoryById(category, id) {
  if (category.id === id) {
    return category;
  }

  if (category.subcategories && category.subcategories.length > 0) {
    for (const subcat of category.subcategories) {
      const found = findCategoryById(subcat, id);
      if (found) return found;
    }
  }

  return null;
}

console.log("Rutas completas:");
const paths = getCategoryFullPath(data);
console.log(paths);

console.log("\nBúsqueda por ID:");
const category = findCategoryById(data, 6);
console.log(category);
