# Movie API (Node.js + Express + MongoDB)

A simple REST API for managing movies, built with Express and Mongoose. Tested with Postman.

## Tech Stack

- Node.js
- Express
- MongoDB + Mongoose

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Make sure MongoDB is running locally on `mongodb://127.0.0.1:27017`.
3. Start the server:
   ```bash
   node app.js
   ```
   The server runs on `http://localhost:3000`.

## API Endpoints

| Method | Endpoint        | Description                 |
| ------ | --------------- | --------------------------- |
| POST   | `/addmovie`     | Add a new movie             |
| GET    | `/getmovies`    | Get all movies              |
| GET    | `/getmovie?title=` | Get a movie by title     |
| PUT    | `/updatemovie`  | Update a movie by id        |
| DELETE | `/deletemovie`  | Delete a movie by id        |

## Screenshots

### 1. Add Movie (`POST /addmovie`)

![Add Movie](screenshots/add-movie.png)

### 2. Get All Movies (`GET /getmovies`)

![Get All Movies](screenshots/get-movies.png)

### 3. Get Specific Movie (`GET /getmovie?title=Dangal`)

![Get Specific Movie](screenshots/get-movie.png)

### 4. Update Movie (`PUT /updatemovie`)

![Update Movie](screenshots/update-movie.png)

### 5. Delete Movie (`DELETE /deletemovie`)

![Delete Movie](screenshots/delete-movie.png)
