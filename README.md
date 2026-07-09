# React Movie Search App

A movie search application built with React and Vite.

This project uses the OMDb API to search for movies and display movie results including titles, release years, types, and poster images.

It is part of my journey toward becoming a Full-Stack AI Developer and helped me practice API fetching, React state management, loading states, error handling, and rendering external data.

## Features

- Search for movies by title
- Fetch movie data from the OMDb API
- Display movie posters
- Display movie title, year, and type
- Loading state while searching
- Error message when no movie is found
- Empty state for no results
- Responsive movie grid layout
- Environment variable for API key

## Technologies Used

- React
- Vite
- JavaScript
- CSS
- OMDb API
- Git
- GitHub

## React Concepts Practiced

- Components
- Props
- `useState`
- Controlled inputs
- Form handling
- Event handling
- API fetching with `fetch()`
- Async/await
- Loading states
- Error states
- Rendering lists with `.map()`
- Conditional rendering
- Environment variables in Vite

## Project Structure

```text
react-movie-search/
├── public/
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── SearchBar.jsx
│   │   ├── MovieList.jsx
│   │   └── MovieCard.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── .env
├── .gitignore
├── index.html
├── package.json
├── vite.config.js
└── README.md

## Live Demo

https://attakorah.github.io/react-movie-search/

Components
Header

Displays the app title and description.

SearchBar

Handles the search input and submits the movie search request.

MovieList

Displays all movie results or an empty state if no movies are found.

MovieCard

Displays a single movie poster, title, year, and type.

Environment Variables

This project uses an OMDb API key stored in a .env file.

Create a .env file in the project root:

VITE_OMDB_API_KEY=your_api_key_here

Do not commit your .env file to GitHub.

Make sure .gitignore contains:

.env
Installation and Setup

Clone the repository:

git clone https://github.com/Attakorah/react-movie-search.git

Go into the project folder:

cd react-movie-search

Install dependencies:

npm install

Create your .env file and add your OMDb API key:

VITE_OMDB_API_KEY=your_api_key_here

Run the development server:

npm run dev

Then open the local URL shown in your terminal, usually:

http://localhost:5173/
Build for Production
npm run build
API Used

This project uses the OMDb API.

Example search endpoint:

https://www.omdbapi.com/?apikey=YOUR_API_KEY&s=batman
Author

Attakorah Emmanuel

Computer Science student at the University of Energy and Natural Resources.

Goal: To become a Full-Stack AI Developer building AI-powered web, mobile, and AI-integrated applications.

Status

Completed ✅