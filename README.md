# Blog Portfolio Backend

A RESTful backend API for the Blog Portfolio application, built using Node.js, Express.js, MongoDB Atlas, and Firebase Authentication.

## 🚀 Live Backend

https://blog-portfolio-backend-1.onrender.com

## 🛠️ Technologies Used

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- Firebase Admin SDK
- Firebase Authentication
- CORS

## ✨ Features

- Fetch all published blog articles.
- Create new blog articles.
- Update existing articles.
- Delete blog articles.
- Like blog articles.
- Firebase-based admin authentication.
- MongoDB Atlas database integration.
- Protected admin API routes.

## 📁 Project Structure

```text
Blog-Portfolio-Backend/
│
├── index.js
├── package.json
├── package-lock.json
├── .gitignore
└── serviceAccountKey.json
```

*Note: `serviceAccountKey.json` is stored locally and must never be uploaded to GitHub.*

## ⚙️ Installation

### 1. Clone the repository

```bash
git clone https://github.com/karthika08-g/Blog-Portfolio-Backend.git
```

### 2. Navigate to the project folder

```bash
cd Blog-Portfolio-Backend
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create the required environment variables:

```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
CLIENT_URL=your_frontend_url
FIREBASE_SERVICE_ACCOUNT=your_firebase_service_account_json
```

Keep all credentials private. Never upload secrets to GitHub.

### 5. Run the server

```bash
npm start
```

Backend runs on the configured port.

## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/blogs` | Get all blogs |
| POST | `/api/blogs` | Create a blog |
| PUT | `/api/blogs/:id` | Update a blog |
| DELETE | `/api/blogs/:id` | Delete a blog |
| PATCH | `/api/blogs/like/:id` | Like a blog |

Admin routes require Firebase ID token authentication.

## 🌐 Frontend Integration

Frontend Repository:  
https://github.com/karthika08-g/Blog-Portfolio

Live Frontend:  
https://blog-portfolio-o8pw.vercel.app

## 👩‍💻 Developer

**Karthika G**

B.E. Computer Science and Engineering

GitHub: https://github.com/karthika08-g

---

⭐ If you like this project, feel free to explore the repository!
