# Reserve-web

A modern curator website built with Next.js, featuring Shopify integration for e-commerce functionality.

## Tech Stack

- **Framework:** Next.js 16
- **Language:** TypeScript
- **Styling:** TailwindCSS
- **Animations:** Framer Motion
- **State Management:** Zustand
- **E-commerce:** Shopify Storefront API

## Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v20 or higher recommended)
- npm or yarn package manager

## Getting Started

### 1. Clone the repository

```bash
git clone <repository-url>
cd Reserve-web
```

### 2. Navigate to the project directory

```bash
cd curator-website
```

### 3. Install dependencies

```bash
npm install
```

### 4. Set up environment variables

Copy the `.env.example` file to `.env.local`:

```bash
cp .env.example .env.local
```

Then edit `.env.local` and add your Shopify credentials:

```env
NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN=your-store.myshopify.com
SHOPIFY_STOREFRONT_ACCESS_TOKEN=your-storefront-access-token
NEXT_PUBLIC_SHOPIFY_API_VERSION=2025-07
```

> **Note:** The Shopify integration is optional. If you leave the environment variables blank, the application will use mock data.

### 5. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

## Available Scripts

In the `curator-website` directory, you can run:

- `npm run dev` - Runs the app in development mode
- `npm run build` - Builds the app for production
- `npm run start` - Runs the built app in production mode
- `npm run lint` - Runs ESLint to check code quality

## Project Structure

```
curator-website/
├── src/
│   ├── app/          # Next.js app directory (pages and routing)
│   ├── components/   # Reusable React components
│   ├── lib/          # Utility functions and configurations
│   └── types/        # TypeScript type definitions
├── public/           # Static assets
└── package.json      # Project dependencies and scripts
```

## Shopify Integration

This project integrates with Shopify's Storefront API to provide e-commerce functionality. To set up:

1. Create a Shopify store (or use an existing one)
2. Generate a Storefront API access token from your Shopify admin panel
3. Add your store domain and access token to `.env.local`

For detailed instructions on generating a Storefront API token, visit the [Shopify documentation](https://shopify.dev/docs/api/storefront).

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
