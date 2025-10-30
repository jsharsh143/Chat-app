# 💬 Real-Time Chat App

A fully functional real-time chat application built with **React.js**, **Node.js**, **Express**, **Socket.io**, and **MongoDB**.  
It allows users to register (with username), connect in real-time, and exchange messages instantly.

---

## 🚀 Features

- ✅ User Login / Registration (via username)
- ✅ Real-time messaging using **Socket.io**
- ✅ Backend API built with **Express.js**
- ✅ MongoDB for user and message storage
- ✅ Frontend using **React + Tailwind CSS**
- ✅ Vite for fast dev build

---

## 🛠 Tech Stack

| Frontend            | Backend              | Database       | Real-Time        |
|---------------------|----------------------|----------------|------------------|
| React + Tailwind    | Node.js + Express    | MongoDB (Mongoose) | Socket.io       |

---

## 📁 Folder Structure

Chat-App/
│
├── backend/
│ ├── models/
│ ├── routes/
│ ├── index.js
│ └── db.js
│
├── frontend/
│ ├── src/
│ │ ├── App.jsx
│ │ ├── Login.jsx
│ │ ├── ChatBox.jsx
│ │ ├── socket.js
│ │ └── index.css
│ └── index.html
│
├── .env
└── README.md

yaml
Copy
Edit

---

## 🔧 Setup Instructions

### ✅ 1. Clone the repository
```bash
git clone https://github.com/your-username/chat-app.git
cd Chat-App

✅ 2. Setup Backend
bash
Copy
Edit
cd backend
npm install
Create .env file:

ini
Copy
Edit
MONGO_URI=your_mongo_connection_string
PORT=3001
Run backend:

bash
Copy
Edit
nodemon index.js
✅ 3. Setup Frontend
bash
Copy
Edit
cd frontend
npm install
npm run dev
App will run on: http://localhost:5173

🧪 How to Test
Open two browser windows.

Login with different usernames.

Start chatting — messages should appear in real-time on both screens.

📷 Screenshot Preview
(Add here some sample chat UI screenshots if required)

🏁 Future Improvements (Optional)
🧑‍🤝‍🧑 Multiple chat rooms

📦 File/image sharing

🔒 JWT-based authentication

🌐 Online user indicators

🧑‍💻 Developed By
Harsh Joshi.................

For Pride Company Project, July 2025