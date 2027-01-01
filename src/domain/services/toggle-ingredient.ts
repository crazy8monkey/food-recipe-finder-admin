/** Removes the ingredient if the list has it, adds it otherwise. */
export const toggleIngredient = <T extends { ingredient_id: string }>(list: T[], ingredient: T): T[] => {
    return list.some((item) => item.ingredient_id === ingredient.ingredient_id)
        ? list.filter((item) => item.ingredient_id !== ingredient.ingredient_id)
        : [...list, ingredient];
};
