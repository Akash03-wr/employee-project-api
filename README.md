# Employee Project Management API

A REST API built with Node.js, Express, MongoDB and JWT. It has role-based access for managers, employees and interns.

## Tech

Node.js, Express, MongoDB, Mongoose, bcrypt, JSON Web Token (JWT), dotenv

## Setup

1. `npm install`
2. Create a `.env` file:
   ```
   MONGO_URI=mongodb://127.0.0.1:27017/claudedb
   JWT_SECRET=your_secret_here
   ```
3. `node server.js`

## Routes

| Method | Route         | Access                                       |
| ------ | ------------- | -------------------------------------------- |
| POST   | /api/register | public                                       |
| POST   | /api/login    | public (returns a JWT, valid for 30 minutes) |
| GET    | /profile      | any logged-in user                           |
| GET    | /manager      | manager only                                 |
| GET    | /projects     | any logged-in user                           |
| POST   | /projects     | manager and employee                         |
| DELETE | /projects/:id | manager only                                 |

## Status codes used

- 401: token missing, invalid or expired
- 403: logged in, but the role is not allowed
- 404: not found

## What I learned

Password hashing with bcrypt, JWT sign and verify, middleware, role-based authorization, Mongoose schemas and references.
