## Cosmic Event Tracker

This is a simple React app that shows upcoming Near-Earth Objects (NEOs) using NASA’s API.

It displays a list of asteroids with their name, estimated diameter, closest approach date, and hazardous status.

You can click on any asteroid to see more details in a modal.

## Features

Fetches NEO data for the current date + next 2 days.

Shows name, estimated diameter, closest approach, and hazard status.

Shows error messages if API fails or data is missing.

Loading spinner while data is being fetched.

Click on an asteroid to see detailed info in a modal.


## Technologies

React.js

CSS 

NASA NEO API for data


## Project Structure


  COSMIC-EVENT-TRACKER

  │

  ├── node_modules
  

  ├── public
 
  └── src

    ├── api
    
    │   └── nasaApi.js
    
    ├── assets
    
    ├── components
    
    │   ├── EventCard.css
    
    │   ├── EventCard.jsx
    
    │   ├── EventDetailModal.css
    
    │   ├── EventDetailModal.jsx
    
    │   ├── EventList.css
    
    │   ├── EventList.jsx
    
    │   ├── Header.css
    
    │   ├── Header.jsx
    
    │   ├── LoadingSpinner.css
    
    │   └── LoadingSpinner.jsx
    
    ├── pages
    
    │   ├── Home.css
    
    │   └── Home.jsx
    
    ├── App.css
    
    ├── App.jsx
    
    ├── index.css
    
    └── main.jsx
