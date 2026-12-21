# React Student Directory

A beginner-friendly React project built to understand how JavaScript's `map()` method works with React to dynamically render lists of data.

## Overview

React Student Directory displays student information using an array of objects and the JavaScript `map()` method.

Instead of manually creating individual student cards, the application generates them dynamically from the student data.

## Features

- Display student information dynamically.
- Render multiple student cards using `map()`.
- Work with arrays of JavaScript objects.
- Use unique keys with React elements.
- Display student name, branch, academic year and email.
- Responsive card layout.

## Technologies Used

- React.js
- JavaScript (ES6+)
- HTML5
- CSS3
- Vite
- npm

## React Concepts Learned

1. React functional components.
2. JSX syntax.
3. JavaScript arrays and objects.
4. JavaScript `map()` method.
5. Dynamic list rendering.
6. React `key` attribute.
7. Accessing object properties.
8. Basic CSS styling and responsive layouts.

## How map() Works

The application uses the JavaScript `map()` method to iterate over the students array and generate individual student cards.

```jsx
{students.map((student) => (
  <div key={student.id}>
    <h2>{student.name}</h2>
    <p>{student.branch}</p>
    <p>{student.year}</p>
    <p>{student.email}</p>
  </div>
))}
```

Each student object is converted into a React element. The unique `student.id` is used as the React key to help React identify list elements.

## Project Structure

```text
react-student-directory/
│
├── public/
├── src/
│   ├── assets/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
└── vite.config.js
```

## Installation and Setup

**1. Clone the repository**

```bash
git clone https://github.com/RiteshKolate21/React-Student-Directory.git
```

**2. Navigate to the project directory**

```bash
cd react-student-directory
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

Open the local URL displayed in your terminal.
