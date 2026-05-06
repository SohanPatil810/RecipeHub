# RecipeHub

RecipeHub is a simple recipe blog web application built with HTML, CSS, and JavaScript. It lets users search for recipes, view recipe cards, and open detailed recipe information using the Spoonacular API.

The project is intentionally beginner-friendly. The code is split into three main files so the page structure, styling, and JavaScript logic are easy to understand.

## Features

- Clean header with the title **Recipe Blog**
- Search bar for finding recipes by keyword
- Fetches recipe results from the Spoonacular API
- Displays 6 recipe cards for each search
- Each recipe card includes an image, title, and **View Details** button
- Fetches recipe ingredients and instructions when a user opens details
- Shows loading messages while data is being fetched
- Handles common errors such as missing API key, invalid API key, failed requests, and no results
- Responsive card layout for desktop and mobile screens

## Tech Stack

- HTML
- CSS
- JavaScript
- Spoonacular API

## Project Structure

```text
RecipeHub/
|-- index.html
|-- styles.css
|-- script.js
|-- README.md
`-- .gitignore
```

## File Overview

### `index.html`

Contains the page structure:

- Header section
- Search form
- Recipe results container
- Recipe details panel
- Links to `styles.css` and `script.js`

### `styles.css`

Contains the visual design:

- Page layout
- Header styling
- Search form styling
- Recipe card grid
- Details panel styling
- Mobile responsive behavior

### `script.js`

Contains the app logic:

- Reads the search input
- Calls the Spoonacular API with `fetch()`
- Displays recipe cards dynamically
- Fetches recipe details by recipe ID
- Shows ingredients and instructions
- Handles loading and error messages

## Spoonacular API Setup

This project uses a placeholder API key for safety:

```js
const API_KEY = "YOUR_API_KEY";
```

To use the app with real API data:

1. Create a Spoonacular account.
2. Get your API key from your Spoonacular dashboard.
3. Open `script.js`.
4. Replace `YOUR_API_KEY` with your own API key.

Example:

```js
const API_KEY = "your_actual_api_key_here";
```

Do not commit or share your real API key publicly.

## API Endpoints Used

### Search Recipes

```text
https://api.spoonacular.com/recipes/complexSearch?query=chicken&number=6&apiKey=YOUR_API_KEY
```

This endpoint searches for recipes based on the user's query.

### Recipe Details

```text
https://api.spoonacular.com/recipes/{recipeId}/information?includeNutrition=false&apiKey=YOUR_API_KEY
```

This endpoint returns extra information about one recipe, including ingredients and instructions.

## How to Run

1. Download or clone the project.
2. Open the project folder.
3. Open `index.html` in your browser.
4. Add your Spoonacular API key in `script.js`.
5. Search for recipes such as `chicken`, `pasta`, `rice`, or `cake`.

No build tools or package installation are required.

## Error Handling

The app includes basic error handling for:

- Empty search input
- Missing placeholder API key replacement
- Invalid or expired API key
- API request failure
- No recipe results found
- Missing recipe instructions

## Learning Goals

This project is useful for learning:

- Basic HTML page structure
- CSS layouts with grid and responsive design
- JavaScript DOM manipulation
- Form event handling
- Fetching data from an API
- Rendering API data dynamically
- Simple user feedback with loading and error states

## Future Improvements

Possible improvements include:

- Add recipe categories
- Add saved or favorite recipes
- Add a modal for recipe details
- Add pagination or a load more button
- Hide the API key using a backend server or environment variables
- Improve accessibility and keyboard navigation

## Author

Created by [Sohan Patil](https://github.com/SohanPatil810).
