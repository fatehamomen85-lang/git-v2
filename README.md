# Turner Car Insurance

## Project Overview

Turner is a React-based car insurance project that allows users to search for car information by selecting details such as location, year, make, and model.

The project displays matching car information, including the car image, make, model, year, location, and price.

## Features

- Select a car location.
- Select a car year.
- Select a car make.
- Select a car model.
- Choose between cash and finance options.
- Search for available cars.
- Display car information in a result card.
- Display a car image with the selected car details.
- Responsive layout for desktop and mobile screens.

## Technologies Used

- React
- JavaScript
- Vite
- HTML
- CSS
- Azure Functions API
- MySQL database

## Project Structure

The project is organised into separate components and CSS files.

```text
Turner/
├── public/
├── src/
│   ├── component/
│   │   ├── Header.jsx
│   │   ├── Header.css
│   │   ├── UploadForm.jsx
│   │   ├── UploadForm.css
│   │   ├── ResultCard.jsx
│   │   ├── ResultCard.css
│   │   ├── Footer.jsx
│   │   └── Footer.css
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── index.html
├── package.json
└── README.md
```

## How to Run the Project

### 1. Install dependencies

Open a terminal in the Turner project folder and run:

```bash
npm install
```

### 2. Start the development server

Run:

```bash
npm run dev
```

Vite will provide a local development address in the terminal. Open that address in a web browser to view the application.

### 3. Build the project

To create a production build, run:

```bash
npm run build
```

## API

The project uses an API to retrieve car information.

During local development, the API runs through Azure Functions:

```text
http://localhost:7071/api/insuranceApi
```

The API provides car data that is used by the React application to display the search results.

## Purpose

This project was created as part of the Level 5 development coursework and demonstrates the use of React components, CSS, API data, form controls, and responsive web design.
