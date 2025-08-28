# Hotel Management API

A backend API for hotel management built with **Node.js** and **MS SQL Server**, fully containerized with **Docker**.  
It supports authentication, user management, and room management with secure practices like **JWT** and **bcrypt**.  
The project follows the **MVC architecture** for clean code separation.

---

#  Features :-
- User authentication (Register/Login) with **JWT** and password hashing using **bcrypt**.
- CRUD operations for **Users** and **Rooms**.
- Centralized error handling with custom middleware.
- Database auto-initialization with **init.sql** (tables + seeds).
- Request validation using **Joi**.
- Postman Collection included for API testing (no secrets included).
- Environment variables management with .
- **CORS** enabled for frontend integration.
- Dev & Prod modes with **nodemon** and **cross-env**.

---

# Tech Stack :-
- **Node.js** / **Express**
- **MS SQL Server**
- **Docker**
- **JWT** / **Bcrypt**
- **Joi**
- **Nodemon**
- **Postman**

---

#  Project Structure
 project-root
- config
- controllers
- middlewares
- models
-routes
-seeds
-utils
-index.js
-.env
-.gitignore
-package.json
-README.md

 Copy code

---

#  Installation & Setup
 Clone repo:  
```bash
git clone https://github.com/abdallah4321/Hotel-Management.git
cd hotel-management
Install dependencies:

bash
Copy code
npm install


bash
Copy code
docker-compose up --build
Development mode:

bash
Copy code
npm run start:dev
Production mode:

bash
Copy code
npm run start:prod
API Endpoints
Users
POST /api/users/register

POST /api/users/login

GET /api/users/:id

Rooms
GET /api/rooms

POST /api/rooms

PUT /api/rooms/:id

DELETE /api/rooms/:id

Testing ()
Import postman_collection.json

Test CRUD operations ()

Security
Passwords hashed with bcrypt

Authentication with JWT

Validations with Joi

---
# Hotel-Management
A backend API for hotel management built with **Node.js** and **MS SQL Server**, fully containerized with **Docker**.   It supports authentication, user management, and room management with secure practices like **JWT** and **bcrypt**.   The project follows the **MVC architecture** for clean code separation.
---

## Features :-
- User authentication (Register/Login) with **JWT** and password hashing using **bcrypt**.
- CRUD operations for **Users** and **Rooms**.
- Centralized error handling with custom middleware.
- Database auto-initialization with **init.sql** (tables + seeds).
- Request validation using **Joi**.
- Postman Collection included for API testing.
- Environment variables management with `.env`.
- **CORS** enabled for frontend integration.
- Dev & Prod modes with **nodemon** and **cross-env**.

---

## Tech Stack
- **Node.js** / **Express**
- **MS SQL Server**
- **Docker**
- **JWT** / **Bcrypt**
- **Joi**
- **Nodemon**
- **Postman**
---