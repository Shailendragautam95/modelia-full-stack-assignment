# 🌆 Modelia Full Stack Assignment

A full-stack AI image generation studio built using **React**, **Node.js**, **Express**, and **Prisma**.

This project simulates an AI image generation workflow — allowing users to **sign up, log in, upload an image, add prompts/styles**, and view their **recent generations**.

---

## 🚀 Tech Stack

### **Frontend**
- React + TypeScript + Tailwind CSS  
- React Router for navigation  
- Axios for API calls  

### **Backend**
- Node.js + Express  
- Prisma ORM with SQLite  
- JWT Authentication  
- Multer for image uploads  
- dotenv for environment variables  

---

## ⚙️ Features

✅ User Authentication (Signup & Login)  
✅ JWT Token-based Auth with protected routes  
✅ Image upload with prompts and styles  
✅ Generation history (fetch latest 5)  
✅ Local image storage under `/uploads`  
✅ Auto redirect to Studio after login/signup  
✅ Responsive UI with Tailwind CSS  

---

## 📁 Folder Structure

modelia-full-stack-assignment/
├── backend/
│ ├── prisma/
│ ├── src/
│ │ ├── controllers/
│ │ ├── middleware/
│ │ ├── routes/
│ │ └── server.ts
│ ├── package.json
│ └── .env
│
└── frontend/
├── src/
│ ├── pages/
│ ├── components/
│ ├── hooks/
│ └── App.tsx
├── package.json
└── tailwind.config.js


---

## Environment Variables (Backend)

Create a `.env` file inside `backend/` with:

DATABASE_URL="file:./dev.db"
JWT_SECRET="supersecretkey"
PORT=4000

🧩 How to Run Locally

1. Clone Repository

git clone https://github.com/Shailendragautam95/modelia-full-stack-assignment.git
cd modelia-full-stack-assignment

2. Setup Backend

cd backend
npm install
npx prisma migrate dev --name init
npm run dev

Backend runs on http://localhost:4000

3. Setup Frontend

cd ../frontend
npm install
npm start

Frontend runs on http://localhost:3000

🧪 API Endpoints

Method	 Endpoint	     Description	           Auth
POST	 /auth/signup	 Register a new user	   ❌
POST	 /auth/login	 Log in existing user	   ❌
POST	 /generations	 Upload image + prompt	   ✅
GET	     /generations	 Fetch user’s generations  ✅

🖼️ Screenshots

frontend/public/screenshots/login.png
frontend/public/screenshots/studio.png
frontend/public/screenshots/signup.png

💡 Future Improvements

* Add “Delete Generation” button
* Deploy backend (Render) + frontend (Vercel)
* Switch SQLite → PostgreSQL
* Add AI model integration (OpenAI API)
* Enhance UI with Tailwind transitions

👨‍💻 **Author**

Shailendra Gautam
Full Stack Developer — Passionate about AI-driven web applications.
📧 seelu.gautam@gmail.com
🔗 LinkedIn Profile : http://www.linkedin.com/in/shailendra-gautam-67478b16a/


