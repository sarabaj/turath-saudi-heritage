# Turath Saudi Heritage

Turath Saudi Heritage is a web project that showcases Saudi heritage, landmarks, regions, and cultural destinations.

The website presents different Saudi regions and well-known destinations such as AlUla, Diriyah, Madain Saleh, Masmak Fortress, Rijal Almaa, Tabuk Castle, and other cultural landmarks. It also includes contact and reservation forms connected to a Node.js and MySQL backend.

## Overview

The goal of this project is to provide a simple tourism and heritage website that helps users explore Saudi Arabia's cultural identity through region pages, landmark information, images, reservation options, and contact forms.

## Features

- Homepage introducing Saudi heritage and tourism destinations
- Region pages for Central, Western, Eastern, Northern, and Southern Saudi Arabia
- Landmark and cultural destination pages
- Contact form with front-end and back-end validation
- Reservation form with MySQL database storage
- Reservation lookup by phone number
- Responsive website layout

## Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | HTML, CSS, JavaScript |
| Backend | Node.js, Express.js |
| Database | MySQL |
| Validation | JavaScript, Express middleware |

## Project Structure

```text
turath-saudi-heritage/
├── index.html
├── about.html
├── deals.html
├── Contact-us.html
├── reservation.html
├── myres.html
├── central.html
├── western.html
├── eastern.html
├── northern.html
├── southern.html
├── assets/
│   ├── css/
│   ├── images/
│   └── js/
├── database/
│   └── schema.sql
├── package.json
└── README.md
```

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Create the database

Import the database schema from:

```text
database/schema.sql
```

By default, the backend expects a MySQL database named:

```text
turath_project
```

### 3. Run the backend server

```bash
npm start
```

The server will run on:

```text
http://localhost:3000
```

### 4. Open the website

Open `index.html` in your browser.

## Backend Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/submit-contact-form` | Submits the contact form |
| POST | `/submit-reservation` | Creates a new reservation |
| GET | `/get-reservations-by-phone` | Retrieves reservations using a phone number |

## Environment Variables

The backend uses local defaults, but these values can be customized using environment variables:

```text
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=turath_project
```

## Purpose

This project was created to practice front-end web development, responsive design, form validation, Node.js backend development, and MySQL database integration through a Saudi heritage and tourism website.
