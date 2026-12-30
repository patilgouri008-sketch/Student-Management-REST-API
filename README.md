# Student Management REST API

## Project Overview

Student Management REST API is a backend application developed using **Node.js and Express.js**. It provides RESTful API endpoints to manage student records through CRUD (Create, Read, Update, Delete) operations.

This project demonstrates backend development concepts such as routing, middleware, request handling, input validation, and error handling.

## Technologies Used

- Node.js
- Express.js
- JavaScript
- REST API
- JSON
- Postman (API Testing)

## Features

- Retrieve all student records.
- Retrieve a student by ID.
- Add new student records.
- Update existing student details.
- Delete student records.
- Validate student input data.
- Handle invalid student IDs.
- Handle student records that do not exist.
- Handle invalid JSON requests.
- Return appropriate HTTP status codes.

## Project Structure

```text
Student-Management-REST-API/
│
├── public/
│   ├── index.html
│   ├── script.js
│   └── style.css
│
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
├── server1.js
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/patilgouri008-sketch/Student-Management-REST-API.git
```

### 2. Navigate to Project Folder

```bash
cd Student-Management-REST-API
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Server

```bash
node server1.js
```

The server runs at:

`http://localhost:3000`

## API Endpoints

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Welcome message |
| GET | `/api/students` | Get all students |
| GET | `/api/students/:id` | Get student by ID |
| POST | `/api/students` | Add a new student |
| PUT | `/api/students/:id` | Update student details |
| DELETE | `/api/students/:id` | Delete student by ID |

## Sample Student Data

```json
{
  "id": 1,
  "name": "Rahul",
  "age": 20,
  "course": "B.Tech"
}
```

## Sample POST Request

**Endpoint:** `POST /api/students`

**Request Body:**

```json
{
  "name": "Amit",
  "age": 22,
  "course": "Computer Science"
}
```

## HTTP Status Codes

| Status Code | Meaning |
|---|---|
| 200 | Successful request |
| 201 | Student created successfully |
| 400 | Invalid input or JSON format |
| 404 | Student or API route not found |
| 500 | Internal server error |

## Testing

API endpoints can be tested using **Postman** by sending GET, POST, PUT, and DELETE requests.

## Data Storage

This project currently uses an in-memory JavaScript array to store student records. Student data is temporary and resets whenever the server restarts.

## Author

**Gouri Patil**

Developed as a learning project using Node.js and Express.js.
