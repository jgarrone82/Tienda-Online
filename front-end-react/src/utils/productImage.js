// Vite only bundles these images when the path is a template literal.
// String concatenation inside `new URL()` leaves them out of the production build.
export const productImageUrl = (fileName) =>
  new URL(`../assets/img/${fileName}`, import.meta.url).href;
