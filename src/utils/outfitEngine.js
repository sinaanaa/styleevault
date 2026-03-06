export const generateOutfit = (items) => {
  const tops = items.filter(i => i.category === "Tops");
  const bottoms = items.filter(i => i.category === "Bottoms");
  const shoes = items.filter(i => i.category === "Shoes");

  if (!tops.length || !bottoms.length || !shoes.length) return null;

  return {
    top: tops[Math.floor(Math.random() * tops.length)],
    bottom: bottoms[Math.floor(Math.random() * bottoms.length)],
    shoes: shoes[Math.floor(Math.random() * shoes.length)]
  };
};

export const aiSuggest = (items, temperature, occasion) => {
  return items
    .map(item => {
      let score = 0;

      if (temperature > 32 && item.category === "Jackets") score -= 5;
      if (temperature > 32 && item.category === "Dresses") score += 5;
      if (item.occasion === occasion) score += 10;

      return { ...item, score };
    })
    .sort((a, b) => b.score - a.score)[0];
};