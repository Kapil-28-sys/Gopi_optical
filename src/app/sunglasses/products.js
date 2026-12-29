export const sunglassesProducts = [
  { id: "SUN-201", name: "Heatwave Classic", shape: "Aviator", audience: "Unisex", color: "Black / Gold", price: 3299, oldPrice: 4299, badge: "BESTSELLER", image: "2057212", description: "A modern aviator with a lightweight profile and warm, sun-ready lenses." },
  { id: "SUN-202", name: "Blue Hour", shape: "Square", audience: "Men", color: "Midnight Blue", price: 2899, oldPrice: 3599, badge: "NEW DROP", image: "7302830", description: "Bold square lines, cool blue tones, and a comfortable fit for long bright days." },
  { id: "SUN-203", name: "Sunday Sol", shape: "Cat eye", audience: "Women", color: "Tortoise", price: 3499, oldPrice: null, badge: "SUN EDIT", image: "2876795", description: "A lifted cat-eye silhouette with a little vintage attitude and everyday ease." },
  { id: "SUN-204", name: "Coastline", shape: "Round", audience: "Unisex", color: "Smoke", price: 2699, oldPrice: 3199, badge: "LIGHTWEIGHT", image: "8937082", description: "Easy round frames built for slow afternoons and the long way home." },
  { id: "SUN-205", name: "Pink Horizon", shape: "Geometric", audience: "Women", color: "Rose", price: 3799, oldPrice: null, badge: "LIMITED COLOR", image: "13234218", extension: "png", description: "A sculptural frame with a soft rose tint and a confident point of view." },
  { id: "SUN-206", name: "High Noon", shape: "Rectangle", audience: "Men", color: "Matte Black", price: 2499, oldPrice: 2999, badge: "EVERYDAY", image: "14666102", description: "A clean rectangular shape with a low-key finish for daily wear." },
  { id: "SUN-207", name: "Little Daylight", shape: "Round", audience: "Kids", color: "Ocean", price: 1899, oldPrice: null, badge: "KIDS EDIT", image: "13198550", description: "A light, playful frame made for playground plans and sunny weekends." },
  { id: "SUN-208", name: "Afterglow", shape: "Square", audience: "Unisex", color: "Amber", price: 3199, oldPrice: null, badge: "JUST IN", image: "838879", description: "Warm amber lenses and a strong shape, made to carry you into golden hour." },
];

export const sunglassesImage = (product, width = 1000) => `https://images.pexels.com/photos/${product.image}/pexels-photo-${product.image}.${product.extension || "jpeg"}?auto=compress&cs=tinysrgb&w=${width}`;
