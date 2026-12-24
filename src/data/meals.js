const m = (id, name, diet, allergens = []) => ({ id, name, diet, allergens });

export const meals = [
  m("ful", "Ful medames with tahini", "Plant-based", ["Sesame"]),
  m("koshari", "Koshari", "Plant-based", ["Wheat"]),
  m("taameya", "Taameya with salad", "Plant-based", ["Sesame"]),
  m("lentil", "Lentil soup", "Plant-based"),
  m("mahshi", "Stuffed vegetables (mahshi)", "Plant-based"),
  m("shakshuka", "Shakshuka", "Vegetarian", ["Egg"]),
  m("areesh", "Areesh cheese salad", "Vegetarian", ["Milk"]),
  m("yogurt", "Yogurt with nuts", "Vegetarian", ["Milk", "Tree nuts"]),
  m("chicken", "Grilled chicken, rice and salad", "Any"),
  m("fish", "Grilled tilapia and salad", "Any", ["Fish"]),
  m("molokhia", "Molokhia with chicken and rice", "Any", ["Milk"]),
];

export function mealsFor(profile) {
  return meals.filter((meal) => {
    const dietOk =
      profile.diet === "Vegetarian"
        ? meal.diet !== "Any"
        : profile.diet === "Plant-based"
          ? meal.diet === "Plant-based"
          : true;
    return (
      dietOk &&
      !meal.allergens.some((a) => (profile.allergies || []).includes(a))
    );
  });
}
