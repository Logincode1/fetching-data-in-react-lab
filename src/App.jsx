import React, { useState, useEffect } from 'react';                                                                      // React and hooks for state and lifecycle management
import { getAllStarships } from './services/starshipService';                                                            // Import the starship fetching service
import StarshipSearch from './components/StarshipSearch/StarshipSearch';                                                 // Import the StarshipSearch component
import StarshipList from './components/StarshipList/StarshipList';                                                       // Import the StarshipList component
import './App.css';

///  Main App component - manages the overall application state and coordinates data flow between child components for the Star Wars starship search application


const App = () => {
  const [allStarships, setAllStarships] = useState([]);                                                                   // State to store all starships fetched from the API
  const [filteredStarships, setFilteredStarships] = useState([]);                                                         // State to store the currently filtered/displayed starships
  const [searchQuery, setSearchQuery] = useState('');                                                                     // State to track the current search query for display purposes

  useEffect(() => {                                                                                                       // Effect hook to fetch starships data when component mounts 


    const fetchStarships = async () => {                                                                                  // Async function to fetch starships from the API service
      const starships = await getAllStarships();                                                                          // Fetch starships from the API
      setAllStarships(starships);                                                                                         // Set allStarships state with fetched data
      setFilteredStarships(starships);                                                                                    // Also set filteredStarships to show all initially
    };

    fetchStarships();
  }, []);                                                                                                                  // Empty dependency array means this runs once when component mounts

  const handleSearch = (query) => {                                                                                        // Handles search functionality by filtering starships based on query
    if (!query) {                                                                                                          // If no query provided, show all starships
      setFilteredStarships(allStarships);                                                                                  // Reset to show all starships
      setSearchQuery('');                                                                                                  // Clear search query
      return;
    }

    const filtered = allStarships.filter(starship =>                                                                       // Filter starships by name (case-insensitive)
      starship.name.toLowerCase().includes(query.toLowerCase())                                                            // Check if starship name includes the search query
    );

    setFilteredStarships(filtered);                                                                                        // Update the displayed starships with the filtered list
    setSearchQuery(query);                                                                                                 // Update the current search query state for display purposes
  };

  const handleReset = () => {                                                                                              // Resets the search by showing all starships and clearing the search query
    setFilteredStarships(allStarships);                                                                                    // Show all starships
    setSearchQuery('');                                                                                                    // Clear the search query
  };  

  return (                                                                                                                 // Main app container with title, search component, and starship list
    <div className="app">
      <h1>Star Wars Starships</h1>

      <StarshipSearch                                                                                                      // Search component with props for search and reset handlers, current query, and results count
        onSearch={handleSearch}                                                                                            // Search handler
        onReset={handleReset}                                                                                              // Reset handler
        searchQuery={searchQuery}                                                                                          // Current search query
        resultsCount={filteredStarships.length}                                                                            // Number of results to display
      />

      <StarshipList starships={filteredStarships} />                                                                       
    </div>
  );
};

export default App;                                                                                                         // Export the App component as default
