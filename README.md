# 👤 User Profile Card Generator

A professional and responsive web application that allows users to create personalized profile cards by entering their name, bio, and profile image URL.

The application uses a Node.js and Express.js backend to process user information through POST requests and dynamically displays the generated profile card on the frontend.

## 🌐 Live Demo

**Live Website:** https://gowtham-profile-card-site1.onrender.com/

**Backend API:** https://user-profile-card-generator-bwva.onrender.com

**GitHub Repository:** https://github.com/GowthamR-2007/user-profile-card-generator

## ✨ Features

- **User Input Form:** Enter full name, bio, and profile image URL.
- **Dynamic Profile Generation:** Generate profile cards using user-provided information.
- **Backend Integration:** Send user data to the backend using HTTP POST requests.
- **Input Validation:** Validate required fields and image URL formats.
- **Loading Indicator:** Display a loading state while processing requests.
- **Error Handling:** Display appropriate error messages.
- **Image Fallback:** Show a default placeholder if the profile image fails to load.
- **Premium UI:** Attractive Black and Gold theme.
- **Responsive Design:** User-friendly interface across different screen sizes.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Website structure |
| CSS3 | Styling and responsive design |
| JavaScript | Frontend functionality |
| Node.js | Backend runtime |
| Express.js | Backend API development |
| CORS | Cross-origin communication |
| Fetch API | Frontend and backend communication |
| Git & GitHub | Version control |
| Render | Cloud deployment |

## 📁 Project Structure

```text
User-profile-card/
│
├── backend/
│   └── server.js
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── package.json
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/GowthamR-2007/user-profile-card-generator.git
```

### 2. Navigate to Project Directory

```bash
cd User-profile-card
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Backend Server

```bash
node backend/server.js
```

The backend server will run at:

```text
http://localhost:5000
```

### 5. Run the Frontend

Open `frontend/index.html` using VS Code Live Server.

For local development, update the API URL in `frontend/script.js` to:

```javascript
const API_URL = "http://localhost:5000/api/profile";
```

For the deployed website, use the Render backend URL provided above.

## 🔗 API Documentation

### Create Profile

**Endpoint:**

```http
POST /api/profile
```

**Request Headers:**

```http
Content-Type: application/json
```

**Request Body:**

```json
{
  "name": "GOWTHAM R",
  "bio": "Computer Science Engineering",
  "imageUrl": "https://i.pravatar.cc/300"
}
```

**Successful Response:**

```json
{
  "success": true,
  "message": "Profile created successfully!",
  "profile": {
    "name": "GOWTHAM R",
    "bio": "Computer Science Engineering",
    "imageUrl": "https://i.pravatar.cc/300"
  }
}
```

**HTTP Status Code:** `201 Created`

## 🚀 Deployment

The application is deployed using Render.

- **Frontend:** Render Static Site
- **Backend:** Render Web Service
- **Source Code:** GitHub

## 🎯 Project Objective

The main objective of this project is to understand how frontend and backend applications communicate with each other through HTTP POST requests.

It demonstrates form handling, input validation, REST API integration, JSON data exchange, dynamic DOM manipulation, and cloud deployment.

## 👨‍💻 Author

**GOWTHAM R**

GitHub: https://github.com/GowthamR-2007

## 📄 License

This project is created for educational and learning purposes.
