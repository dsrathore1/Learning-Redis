<div align="center">

# Redis Learning Projects

</div>

A collection of small, focused projects built while learning Redis concepts step by step.
Each chapter introduces a new Redis feature and applies it in a practical Node.js example.
The goal is to move from basic operations to real-world usage through hands-on implementation.

---

## Project Structure

```

01 Foundation/
02 Site Banner/

````

- **01 Foundation**
  Covers the basics of Redis setup, connection, and simple operations.

- **02 Site Banner**
  Demonstrates a practical use case where Redis is used to manage a site-wide banner.

---

## Tech Stack

- Node.js
- Express.js
- Redis
- Docker (for Redis container)

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/dsrathore1/Learning-Redis.git
cd Learning-Redis
````

### 2. Start Redis using Docker

```bash
docker-compose up -d
```

### 3. Install dependencies

For each project:

```bash
cd "02 Site Banner"
npm install
```

### 4. Run the server

```bash
node src/index.js
```

Server will run on:

```
http://localhost:3000
```

---

## Example Use Case

This project shows how Redis can be used as a fast in-memory store to:

* Enable or disable a global site banner
* Quickly check if a banner exists
* Avoid unnecessary database queries

---

## Learning Approach

Each folder represents a focused step in learning Redis:

* Start simple (connection, basic commands)
* Apply concepts in small real-world scenarios
* Keep implementations minimal but practical

---

## Notes

* This is a learning-focused repository, not a production-ready system
* Code is intentionally simple to highlight Redis usage
* Each chapter builds on the previous one

---

## Future Improvements

* Add expiration (TTL) to banners
* Introduce caching strategies
* Add authentication layer
* Expand to more Redis data structures (lists, sets, pub/sub)

---