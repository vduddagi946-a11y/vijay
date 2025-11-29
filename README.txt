Vijaya Premium Exports — Backend + Frontend Package
Project: vijaya-premium-backend

Contents:
- backend/  (Node.js + Express)
- admin/    (simple admin HTML pages)
- frontend/ (your existing static site files - copied)

Important:
1) Create a .env file in backend/ based on .env.example and fill in your real secrets.
2) Replace MONGO_URI's PASSWORD_REMOVED with your actual DB user password in Railway environment variables (do not store real password in this file).
3) To run locally:
   cd backend
   npm install
   npm run seed  # creates owner lordvijay143@gmail.com / changeme123
   npm run dev

Railway upload instructions:
- Go to https://railway.app
- New Project -> Deploy from ZIP -> Upload this ZIP
- After deployment, set environment variables as described in .env.example (MONGO_URI must contain real password)
- Run npm run seed once from Railway Console to create owner account

Owner credentials after seeding:
  Email: lordvijay143@gmail.com
  Password: changeme123

