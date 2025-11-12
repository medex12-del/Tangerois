# TR Shop - E-Commerce Platform

A modern e-commerce web application built with React and Vite, featuring a clean UI for browsing and purchasing kitchen appliances and laundry machines.

## Features

- **Product Catalog**: Browse kitchen appliances and laundry machines with detailed information
- **Hero Slider**: Full-width image carousel on the homepage
- **Shopping Cart**: Add products to cart with quantity management
- **Product Search**: Search and filter products by name, price, and rating
- **Admin Panel**: Add, edit, and delete products
- **Responsive Design**: Mobile-friendly interface
- **Modern UI**: Clean design with React Icons and smooth animations

## Tech Stack

- **React** - UI library
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **React Icons** - Icon library
- **Context API** - State management

## Project Structure

```
├── public/
│   ├── Hero1.png
│   ├── Hero2.jpg
│   └── TR.png
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   └── Footer.jsx
│   ├── context/
│   │   ├── CartContext.jsx
│   │   └── ProductContext.jsx
│   ├── data/
│   │   └── products.json
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Products.jsx
│   │   ├── ProductDetail.jsx
│   │   ├── Cart.jsx
│   │   └── Admin.jsx
│   ├── styles/
│   │   ├── Home.css
│   │   ├── Products.css
│   │   ├── Navbar.css
│   │   └── Footer.css
│   ├── App.jsx
│   └── main.jsx
└── package.json
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd tr-shop
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Pages

- **Home** (`/`) - Hero slider, search bar, and category cards
- **Products** (`/products`) - Product listing with search and filters
- **Product Detail** (`/products/:id`) - Individual product information
- **Cart** (`/cart`) - Shopping cart with checkout
- **Admin** (`/admin`) - Product management dashboard

## Product Categories

- Kitchen Appliances (Refrigerators, Coffee Makers, Dishwashers, Microwaves)
- Laundry (Washing Machines, Dryers)

## State Management

The app uses React Context API for state management:
- **ProductContext** - Manages product data and CRUD operations
- **CartContext** - Manages shopping cart state

## Styling

- Custom CSS with modern design patterns
- Gradient backgrounds and smooth transitions
- Responsive grid layouts
- Hover effects and animations

## License

MIT
