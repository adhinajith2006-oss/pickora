export interface Product {
  id: number;
  title: string;
  description: string;
  image: string;
  price: number;
  category: string;
  rating: { rate: number; count: number };
}

// Keep the API spelling in requests and use readable labels in the interface.
export function categoryLabel(value: string) {
  switch (value) {
    case "men's clothing":
      return 'Men’s clothing';
    case "women's clothing":
      return 'Women’s clothing';
    case 'jewelery':
      return 'Jewellery';
    case 'electronics':
      return 'Electronics';
    default:
      return value;
  }
}

export function imageFallback(event: Event, id: number) {
  const img = event.target as HTMLImageElement;
  const backup = 'images/products/' + id + '.webp';
  if (img.src.endsWith('pickora.svg')) return;
  if (id <= 20 && !img.src.endsWith(backup)) img.src = backup;
  else {
    img.src = 'pickora.svg';
    img.alt = 'Photo unavailable';
  }
}
