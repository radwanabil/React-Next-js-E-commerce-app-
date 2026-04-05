# E-Commerce Store

A modern, full-featured e-commerce application built with Next.js, React, Redux, and TypeScript. Browse products, filter by category and price, manage your shopping cart, and authenticate users.

## Features

- **Product Browsing**: Browse a curated collection of products from the Escuela JS API
- **Advanced Filtering**: Filter products by:
  - Product title/search
  - Category
  - Price range (min/max)
- **Pagination**: Navigate through product pages with intuitive controls
- **Shopping Cart**: Add/remove items, view cart in a dialog modal
- **User Authentication**: Login functionality with Redux state management
- **Server-Side Rendering**: Fast page loads with Next.js 
- **TypeScript**: Type-safe codebase for better development experience

## Tech Stack

- **Framework**: [Next.js 15+](https://nextjs.org) with App Router
- **Language**: [TypeScript](https://www.typescriptlang.org)
- **State Management**: [Redux Toolkit](https://redux-toolkit.js.org)
- **Styling**: [Tailwind CSS](https://tailwindcss.com)
- **UI Components**: Custom React components
- **API**: [Escuela JS API](https://api.escuelajs.co/api/v1)


## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn or pnpm

### Installation

1. Clone the repository and install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

## Available Scripts

```bash
# Start development server with hot reload
npm run dev

# Build for production
npm run build

```

## Key Features Explained

### Product Listing & Filtering

- Products are fetched from the Escuela JS API on the server side
- Pagination supports 12 products per page
- Filtering by title, category, and price range is applied through URL query parameters
- Results summary shows current page and active filters

### Shopping Cart

- Redux Toolkit manages cart state globally
- Add/remove products from cart
- Cart dialog displays all items and totals
- Persists across page navigation

### User Authentication

- Login page at `/login` route
- Authentication state managed in Redux


## API Integration

The application uses the [Escuela JS Public API](https://api.escuelajs.co/api/v1):

- `GET /products` - Fetch paginated products with filtering
- `GET /categories` - Fetch all product categories
- Cache revalidation: 60s for products, 3600s for categories

## Future Improvements

- [ ] Product detail pages
- [ ] User reviews and ratings
- [ ] Wishlist functionality
- [ ] Checkout and payment integration
- [ ] Order history
- [ ] Product search improvements
- [ ] Dark mode support
- [ ] User profile management

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Redux Toolkit Documentation](https://redux-toolkit.js.org/docs/introduction/getting-started)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

## License

This project is open source and available under the MIT License.
