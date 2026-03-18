# A'LONEUR! — Data-Driven Food Delivery Web Application

## Overview

A'LONEUR! is a structured **data-driven food delivery web application** designed to manage users, carts, and orders using a persistent client-side database.

The project focuses on reliable data handling, consistent application logic, and optimized performance while operating without a traditional backend server.

It demonstrates how modern front-end technologies can manage complex application states using browser-based storage systems.

---

## Key Features

- User authentication system
- Cart management and order processing
- Persistent client-side database using IndexedDB
- Structured data management for users, carts, and orders
- Consistent application state handling
- Optimized performance and reliable data integrity
- Clean and modular front-end architecture

---

## Tech Stack

- JavaScript
- React
- HTML / CSS
- Vite
- IndexedDB (client-side database)

---

## Project Structure

aloneur/
├── src/ # Application source code
├── assets/ # Static resources (styles, images)
├── database/ # IndexedDB logic and data handling
├── README.md
└── vite.config.ts # Vite configuration

---

## How It Works

The application uses **IndexedDB** to persist structured data locally in the browser.

It manages:

- user sessions
- cart operations
- order storage

All data interactions follow a consistent data model to ensure reliability and maintainability.

---

## Installation

Clone the repository:

git clone https://github.com/Fadall/aloneur.git

cd aloneur

Install dependencies:

npm install

Start the development server:

npm run dev

Open your browser at:

http://localhost:8080

⚠️ This project requires a **local development server**. Opening `index.html` directly with `file://` will not work due to IndexedDB and ES module restrictions.

---

## Project Goals

- Build a reliable **data-driven web application** without an external backend
- Ensure strong **data consistency and integrity** in client-side storage
- Design scalable and maintainable application logic
- Demonstrate structured front-end architecture

---

## Author

**Mohamed El Fadilou Kebe**

AI & Software Engineering Student

GitHub: https://github.com/Fadall  
LinkedIn: https://www.linkedin.com/in/mohamed-el-fadilou-kebe-97826427a/
