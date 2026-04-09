# MERN Stack Blogging Application

A full-stack blogging application built with the MERN stack (MongoDB, Express.js, React.js, Node.js).

## Features

- User registration and authentication using JWT
- Create, read, update, and delete blog posts
- Responsive user interface
- RESTful API design
- Secure password hashing with bcrypt

## Tech Stack

### Frontend
- React.js
- React Router DOM
- Axios
- CSS3

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs
- CORS

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd mern-blog-app
   ```

2. Install backend dependencies:
   ```bash
   cd backend
   npm install
   ```

3. Install frontend dependencies:
   ```bash
   cd ../frontend
   npm install
   ```

4. Set up environment variables:
   - Create a `.env` file in the backend directory
   - Add MongoDB connection string and JWT secret

5. Start MongoDB (ensure it's running locally or provide cloud URI)

## Usage

1. Start the backend server:
   ```bash
   cd backend
   npm start
   ```

2. Start the frontend development server:
   ```bash
   cd frontend
   npm start
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### Blogs
- `GET /api/blogs` - Get all blogs
- `POST /api/blogs` - Create a new blog (requires auth)
- `GET /api/blogs/:id` - Get a specific blog
- `PUT /api/blogs/:id` - Update a blog (requires auth and ownership)
- `DELETE /api/blogs/:id` - Delete a blog (requires auth and ownership)

## Project Structure

```
mern-blog-app/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   └── Blog.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── blogRoutes.js
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── api.js
│   │   ├── App.css
│   │   ├── App.js
│   │   ├── components/
│   │   │   ├── BlogCard.js
│   │   │   └── Navbar.js
│   │   └── pages/
│   │       ├── BlogDetails.js
│   │       ├── CreateBlog.js
│   │       ├── Home.js
│   │       ├── Login.js
│   │       └── Register.js
│   ├── package.json
│   └── README.md
└── package.json
```

## Conclusion

The MERN Stack Blogging Application successfully demonstrates the implementation of a full-stack web application using modern JavaScript technologies. The project covers essential aspects of web development including user authentication, CRUD operations, responsive design, and RESTful API design.

*End of Project Report*