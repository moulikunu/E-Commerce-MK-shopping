# Quick Start Guide - MK ShoppingZone

## Running the Development Server

```bash
cd frontend
npm install
npm run dev
```

The application will be available at `http://localhost:5173`

## Key Features to Test

### 1. Search Functionality
- Use the search bar in the navbar
- Try searching for:
  - Product names: "headphones", "shirt", "yoga"
  - Categories: "electronics", "fashion", "sports"
  - Brands: "SoundMax", "UrbanWear", "SprintX"
  - Keywords in descriptions

### 2. Product Carousels
- Home page features multiple auto-playing carousels
- Use arrow buttons to manually navigate
- Click dots to jump to specific slides

### 3. Category Browsing
- Click category cards on home page
- Use sidebar filters on products page
- See product counts per category

### 4. Animations
- Hover over product cards to see zoom effects
- Watch hero banner auto-slide every 6 seconds
- Notice smooth page transitions
- Category icons animate on hover

### 5. Filtering & Sorting
- Filter by category, price range, and rating
- Sort by: Relevance, Popular, Price, Rating, Newest
- Clear all filters with one click

## Product Statistics

- **Total Products**: 119
- **Categories**: 8
- **Electronics**: 35 products (smartphones, laptops, cameras, TVs, smart home)
- **Fashion**: 25 products (clothing, shoes, bags, accessories)
- **Sports**: 22 products (fitness equipment, outdoor gear, sports items)
- **Home & Kitchen**: 12 products
- **Books**: 8 products
- **Beauty**: 8 products
- **Grocery**: 8 products
- **Toys**: 10 products

## Testing Checklist

- [ ] Search bar works on desktop and mobile
- [ ] Product carousels auto-play and can be manually controlled
- [ ] Category filters show correct product counts
- [ ] All animations are smooth and not jarring
- [ ] Products page displays all 119 products
- [ ] Filtering and sorting work correctly
- [ ] Mobile menu opens/closes properly
- [ ] Product cards show discount badges
- [ ] Hero banner cycles through all 5 slides
- [ ] "Add to Cart" button works with animation

## Browser Compatibility

Tested and optimized for:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Notes

- Images use lazy loading
- Animations are GPU-accelerated
- Product filtering is memoized for performance
- Carousel auto-play can be disabled if needed
