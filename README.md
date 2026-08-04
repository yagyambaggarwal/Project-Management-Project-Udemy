# Project Camp Backend

A practical backend project built to understand how real-world project management systems work. This project is designed to help teams create projects, assign members, manage tasks and subtasks, add notes, and keep everything organized through a secure API.

This was built as a learning journey in backend development, and it focuses on solving a very common problem: how to manage work smoothly when multiple people are involved.

---

## 🌟 What this project is about

Project Camp Backend is a RESTful API for a collaborative project management system. It allows users to:

- create and manage projects
- invite team members
- assign roles like Admin, Project Admin, and Member
- create tasks and subtasks
- track task progress
- add notes to projects
- handle authentication and secure access

In simple words, this project helps teams stay organized and work together more efficiently.

---

## 🚀 Why this project matters

Many teams struggle with scattered tasks, unclear responsibilities, and poor communication. This project tries to solve that by giving a structured backend system where:

- work is divided clearly
- responsibilities are assigned properly
- progress can be tracked easily
- access can be controlled based on user roles

It is a strong foundation for building larger project management applications in the future.

---

## ✅ Features implemented

### User Authentication and Security
- User registration
- Login with secure JWT authentication
- Password change and reset flow
- Email verification support
- Refresh token handling
- Role-based access control

### Project Management
- Create projects
- View project details
- Update or delete projects
- Manage project members
- Assign roles to members

### Task and Subtask Management
- Create tasks inside projects
- Assign tasks to team members
- Update task status
- Add subtasks under tasks
- Mark subtasks as complete

### Notes Management
- Add notes to projects
- View, update, and delete notes

### File Handling
- Upload attachments for tasks
- Store files in the public images folder

### Health Check
- Simple API health endpoint for checking server status

---

## 🛠️ Tech Stack

This project uses the following technologies:

- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- bcrypt for password hashing
- Cookie Parser
- CORS
- Multer for file uploads
- Nodemailer and Mailgen for email communication
- Express Validator for input validation
- dotenv for environment configuration

---

## 🧠 What I learned while building this

This project helped me understand several important backend concepts:

- building REST APIs
- working with MongoDB and Mongoose models
- handling authentication and authorization
- managing role-based permissions
- creating secure and clean API structures
- working with file uploads
- using environment variables for security
- building real-world features step by step

---

## 🔧 How to run this project locally

### 1. Install dependencies

```bash
npm install
```

### 2. Create environment variables

Create a `.env` file in the root folder and add the required values such as:

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
ACCESS_TOKEN_SECRET=your_access_secret
REFRESH_TOKEN_SECRET=your_refresh_secret
ACCESS_TOKEN_EXPIRY=1d
REFRESH_TOKEN_EXPIRY=10d
CORS_ORIGIN=http://localhost:5173
MAILTRAP_SMTP_HOST=your_smtp_host
MAILTRAP_SMTP_PORT=2525
MAILTRAP_SMTP_USER=your_smtp_user
MAILTRAP_SMTP_PASS=your_smtp_pass
SERVER_URL=http://localhost:3000
FORGOT_PASSWORD_REDIRECT_URL=http://localhost:3000
```

### 3. Start the server

```bash
npm run dev
```

The server will start locally and you can test the API through tools like Postman or Thunder Client.

---

## 🧩 Project structure

The project is organized in a clear backend structure:

- `src/controllers` - handles business logic
- `src/routes` - defines API endpoints
- `src/models` - MongoDB schema models
- `src/middlewares` - authentication, validation, and file upload logic
- `src/utils` - reusable helpers and response/error handling
- `src/db` - database connection setup

---

## ⚠️ Problems faced during development

Building this project was not always easy. Some of the main challenges were:

- understanding how authentication and refresh tokens work properly
- implementing role-based access correctly for different users
- connecting multiple models and making the API flow smooth
- handling file uploads safely and properly
- managing validation and error responses in a clean way
- learning how to structure a backend project in a scalable manner

These challenges helped me grow a lot as a developer.

---

## 🌈 How this project helps

This project helps in a very practical way:

- it brings structure to team work
- it reduces confusion around responsibilities
- it creates a strong base for building full-stack applications
- it teaches important backend development skills through real features

It is a good example of how backend systems support modern collaboration tools.

---

## 🔮 Future scope

There is a lot of room to improve this project further. Some future ideas are:

- add a frontend dashboard for better user experience
- add real-time notifications and chat
- support drag-and-drop task boards
- add comments and activity logs
- include team analytics and reports
- improve file storage with cloud services
- add admin dashboard features
- add search and filtering for tasks and projects

This project can easily grow into a full project management platform.

---

## 🙏 Acknowledgements

A big thank you to my mentor, Hitesh Choudhary, for his support, guidance, and encouragement throughout this learning journey. His teaching style helped me understand backend development in a practical and easy way.

---

## 📌 Summary

Project Camp Backend is more than just an API project. It is a step toward building real-world software that solves everyday team collaboration problems. It combines authentication, project organization, task tracking, role-based access, and file handling into one solid backend foundation.

This project represents learning, growth, and the beginning of building something meaningful.
