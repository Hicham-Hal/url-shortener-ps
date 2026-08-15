# URL Shortening Service

A simple RESTful API for shortening long URLs, built with Node.js, Express, and MongoDB (Mongoose).

Solution for the [roadmap.sh URL Shortening Service project](https://roadmap.sh/projects/url-shortening-service).

## Features

- Create a short code for a long URL
- Retrieve the original URL from a short code
- Update the URL behind an existing short code
- Delete a short code
- Track and retrieve access statistics (number of times a short URL was retrieved)

## Tech Stack

- [Node.js](https://nodejs.org/) + [Express 5](https://expressjs.com/)
- [MongoDB](https://www.mongodb.com/) + [Mongoose](https://mongoosejs.com/)
- [dotenv](https://www.npmjs.com/package/dotenv) for environment variables

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- A MongoDB Atlas cluster (or update `lib/connectDb.js` to point at your own MongoDB instance)

### Installation

```bash
git clone https://github.com/Hicham-Hal/URL-Shortening-Service.git
cd URL-Shortening-Service
npm install
```

### Environment Variables

Create a `.env` file in the project root:

```env
PORT=3000
DB_USERNAME=your_mongodb_username
DB_PASSWORD=your_mongodb_password
```

`DB_USERNAME` and `DB_PASSWORD` are used to build the MongoDB Atlas connection string in `lib/connectDb.js`. `PORT` is optional and defaults to `3000`.

### Running the Server

```bash
npm start
```

The server will start on `http://localhost:3000` (or your configured `PORT`) and connect to MongoDB.

## API Reference

All endpoints are prefixed with `/shorten`.

### Create a Short URL

```
POST /shorten
Content-Type: application/json

{
  "url": "https://www.example.com/some/long/url"
}
```

**Success — `201 Created`**
```json
{
  "id": "1",
  "url": "https://www.example.com/some/long/url",
  "shortCode": "abc123",
  "createdAt": "2021-09-01T12:00:00Z",
  "updatedAt": "2021-09-01T12:00:00Z"
}
```

**Errors**
- `400 Bad Request` — missing `url` or invalid URL format

### Retrieve the Original URL

```
GET /shorten/:shortCode
```

**Success — `200 OK`**
```json
{
  "id": "1",
  "url": "https://www.example.com/some/long/url",
  "shortCode": "abc123",
  "createdAt": "2021-09-01T12:00:00Z",
  "updatedAt": "2021-09-01T12:00:00Z"
}
```

**Errors**
- `404 Not Found` — no URL exists for that short code

Each call to this endpoint increments the short URL's access count.

### Update a Short URL

```
PUT /shorten/:shortCode
Content-Type: application/json

{
  "url": "https://www.example.com/some/updated/url"
}
```

**Success — `200 OK`**
```json
{
  "id": "1",
  "url": "https://www.example.com/some/updated/url",
  "shortCode": "abc123",
  "createdAt": "2021-09-01T12:00:00Z",
  "updatedAt": "2021-09-01T12:30:00Z"
}
```

**Errors**
- `400 Bad Request` — missing `url` or invalid URL format
- `404 Not Found` — no URL exists for that short code

### Delete a Short URL

```
DELETE /shorten/:shortCode
```

**Success**
- `204 No Content`

**Errors**
- `404 Not Found` — no URL exists for that short code

### Get URL Statistics

```
GET /shorten/:shortCode/stats
```

**Success — `200 OK`**
```json
{
  "id": "1",
  "url": "https://www.example.com/some/long/url",
  "shortCode": "abc123",
  "createdAt": "2021-09-01T12:00:00Z",
  "updatedAt": "2021-09-01T12:00:00Z",
  "accessCount": 10
}
```

**Errors**
- `404 Not Found` — no URL exists for that short code

## Example Usage (curl)

```bash
# Create a short URL
curl -X POST http://localhost:3000/shorten \
  -H "Content-Type: application/json" \
  -d '{"url": "https://www.example.com/some/long/url"}'

# Retrieve the original URL
curl http://localhost:3000/shorten/abc123

# Update a short URL
curl -X PUT http://localhost:3000/shorten/abc123 \
  -H "Content-Type: application/json" \
  -d '{"url": "https://www.example.com/some/updated/url"}'

# Get stats
curl http://localhost:3000/shorten/abc123/stats

# Delete a short URL
curl -X DELETE http://localhost:3000/shorten/abc123
```

## Project Structure

```
.
├── index.js              # App entry point
├── lib/
│   └── connectDb.js       # MongoDB connection setup
├── user.model.js          # Mongoose schema/model for URLs
├── user.controller.js     # Route handler logic
├── user.route.js          # Express router for /shorten
└── package.json
```

## License

ISC