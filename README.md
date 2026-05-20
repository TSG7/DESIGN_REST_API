📦 REST API using Node.js & Express.js

A simple and scalable RESTful API built with Node.js and Express.js that performs full CRUD (Create, Read, Update, Delete) operations on user data.

This project is designed as a beginner-friendly backend system and demonstrates real-world API design practices, routing, middleware usage, and Postman testing.

🚀 Features
✅ Get all users
✅ Get user by ID
✅ Create new user
✅ Update existing user
✅ Delete user
✅ Express Router (modular structure)
✅ Middleware (JSON parsing)
✅ Proper HTTP status codes
✅ Postman API testing
✅ Mock JSON data (no DB required)
🛠️ Tech Stack
Backend: Node.js, Express.js
Testing Tool: Postman
Data: JSON (Mock Data)
📁 Project Structure
rest-api-project/
│
├── index.js
├── package.json
├── MOCK_DATA.json
├── routes/
│   └── users.js
└── README.md
⚙️ Installation & Setup
1️⃣ Clone the repository
git clone <your-repo-url>
cd rest-api-project
2️⃣ Install dependencies
npm install
3️⃣ Run the server
npm start

OR (for development)

npm run dev
🌐 Server URL
http://localhost:8000
📡 API Endpoints
🔹 Get All Users
GET /api/users
🔹 Get User by ID
GET /api/users/:id
🔹 Create New User
POST /api/users
Request Body
{
  "first_name": "Sai",
  "last_name": "Ganesh",
  "email": "sai@example.com",
  "gender": "Male",
  "job_title": "Developer"
}
🔹 Update User
PATCH /api/users/:id
🔹 Delete User
DELETE /api/users/:id
🧪 Testing with Postman

Use Postman to test all endpoints:

Select method (GET, POST, PATCH, DELETE)
Enter URL
Add JSON body (for POST/PATCH)
Click Send
📚 Key Concepts Covered
REST API design
CRUD operations
Routing in Express
Middleware usage
JSON handling
Dynamic route parameters
Status codes
API testing
⚡ Future Improvements
🔹 Integrate MongoDB (Mongoose)
🔹 Add Authentication (JWT)
🔹 Implement MVC Architecture
🔹 Add Validation & Error Handling
🔹 Deploy API (Render / AWS / Vercel)
👨‍💻 Author

Sai Ganesh
