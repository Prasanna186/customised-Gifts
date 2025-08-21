PictoGifts Backend - Ready to Run (No Payments)

How to run:
1. Copy .env.example to .env and fill values
2. npm install
3. npm run dev

Available endpoints:
GET /              - health
POST /api/auth/register
POST /api/auth/login
GET /api/products
POST /api/products (protected)
POST /api/upload (protected) - body: { image: <base64 or url> }
POST /api/orders (protected)
