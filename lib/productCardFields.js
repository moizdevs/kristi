// The only product fields a storefront card reads. Keeping this in one place
// means every list query stays small, and images: $slice 2 reads just the two
// images the card can show (the second is a fallback for a missing first).
export const productCardFields = {
  title: 1,
  price: 1,
  compareAtPrice: 1,
  collection: 1,
  images: { $slice: 2 },
};

/** Plain, serialisable card data from a lean product document. */
export const toProductCard = ({ _id, title, price, compareAtPrice, images = [], collection }) => ({
  _id: String(_id),
  title,
  price,
  compareAtPrice,
  images,
  collection: collection?.name ? { name: collection.name } : null,
});
