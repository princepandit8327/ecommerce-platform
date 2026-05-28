# E-Commerce Platform (Minimal Scaffold)

Backend: Node.js, Express, MongoDB
Frontend: React

Quick start:

1. Backend

```
cd backend
cp .env.example .env
# edit .env to set MONGO_URI and JWT_SECRET
npm install
node server.js
```

2. Frontend

```
cd frontend
npm install
npm start
```

The backend already includes JWT auth, product listing with search/filters, Stripe checkout integration (requires `STRIPE_SECRET`), simple admin endpoints, and a recommendation util stub.
