# E-Commerce MVP - Quick Start Guide

## 🚀 Getting Started

The development server is already running at: **http://localhost:5174/**

## 📱 Pages & Features

### 1. Home Page (/)
- Full-width hero slider with 3 slides
- Search functionality
- Category cards with pricing
- Filter options (All, Price ascending, Price descending, Rating)

### 2. Products Page (/products)
- Product grid layout
- Search bar for filtering products
- Sorting options
- Product cards with images, descriptions, and prices

### 3. Product Detail Page (/products/:id)
- Large product image
- Detailed product information
- Star ratings and review count
- "Add to Cart" button
- Customer reviews section with 3 sample reviews

### 4. Shopping Cart (/cart)
- List of added items
- Quantity adjustment (+/-)
- Remove items functionality
- Price summary (Subtotal, Shipping, Total)
- "Commander" (Order) button

### 5. Admin Panel (/admin)
- Add new products
- Edit existing products
- Delete products
- Product management table

## 🎨 Design Features

### Color Scheme (Tangerois-inspired):
- **Primary Red**: #d32f2f (buttons, prices, accents)
- **Dark Gray**: #333 (text, secondary buttons)
- **Light Gray**: #f5f5f5 (backgrounds)
- **White**: #ffffff (cards, navbar)

### Typography:
- Sans-serif font family (System fonts: Segoe UI, Roboto, etc.)

### UX Laws Applied:
1. **Hick's Law** - Limited filter options
2. **Fitts's Law** - Large clickable buttons
3. **Miller's Law** - Concise product descriptions
4. **Jakob's Law** - Familiar e-commerce patterns
5. **Law of Proximity** - Grouped related information
6. **Aesthetic-Usability Effect** - Clean, appealing design

## 🛠️ Technical Stack

- **React.js** - UI framework
- **React Router** - Page navigation
- **useContext + useReducer** - State management
- **Vite** - Build tool
- **JSON** - Mock product data

## 📦 Sample Products

The app includes 6 sample products:
1. Wireless Headphones - $89
2. Smart Watch - $199
3. Laptop Stand - $45
4. Mechanical Keyboard - $129
5. USB-C Hub - $39
6. Portable Charger - $35

## 🎯 Key Features

✅ Responsive design
✅ Shopping cart with quantity management
✅ Product search and filtering
✅ Star ratings and reviews
✅ Admin CRUD operations
✅ Smooth transitions and hover effects
✅ Full-width hero section
✅ Clean, minimal interface

## 🔄 State Management

- **CartContext**: Manages shopping cart (add, remove, update quantity, clear)
- **ProductContext**: Manages product list (CRUD operations)

## 📝 Notes

- All product images use Unsplash placeholder images
- Reviews are hardcoded sample data
- No backend - all data stored in local state
- Admin changes persist only during session
