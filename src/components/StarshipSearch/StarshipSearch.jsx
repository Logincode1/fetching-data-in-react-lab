import React, { useState } from 'react';

/// StarshipSearch component - provides search functionality with form input, displays search metadata, and handles reset functionality
const StarshipSearch = ({ onSearch, onReset, searchQuery, resultsCount }) => {
  const [inputValue, setInputValue] = useState('');                                                                                            // Local state for the input field value (controlled component)

  const handleSubmit = (e) => {                                                                                                                // Handles form submission for search - prevents default, trims input, calls onSearch, and clears input
    e.preventDefault();
    onSearch(inputValue.trim());
    setInputValue('');
  };

  const handleReset = () => {                                                                                                                  // Handles reset button click - clears local input value and calls parent reset function
    setInputValue('');
    onReset();
  };

  return (
    <div className="starship-search">
      <div className="search-metadata">
        <p>Showing {resultsCount} results</p>
        <p>
          {searchQuery 
            ? `Last search: "${searchQuery}"`                                                                                                   // If there's a search query, show it
            : 'Search for a starship by name.'                                                                                                  // Otherwise, show default prompt
          }
        </p>
      </div>
      
      <form onSubmit={handleSubmit} className="search-form">                                                                                    {/* Form for search input and submission */}
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Enter starship name..."
          className="search-input"
        />
        <button type="submit" className="search-button">
          Search
        </button>
      </form>

      {searchQuery && (                                                                                                                         // Conditionally render reset button only if there's an active search query                         
        <button 
          onClick={handleReset}
          className="reset-button"
        >
          Show all starships
        </button>
      )}
    </div>
  );
};

export default StarshipSearch;