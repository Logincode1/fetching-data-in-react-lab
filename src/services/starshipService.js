const BASE_URL = 'https://swapi.dev/api/starships';                                         // Base URL for the Star Wars API starships endpoint

                                                                /// Fetches all starships from the Star Wars API - returns array of starship objects or empty array if error occurs
const getAllStarships = async () => {
  try {
    const response = await fetch(BASE_URL);                                                 // Make HTTP request to the SWAPI
    const data = await response.json();                                                     // Parse the JSON response
    return data.results;                                                                    // Return the results array containing starship objects
  } catch (error) {
    console.error('Error fetching starships:', error);                                      // Log error and return empty array as fallback
    return [];
  }
};

export { getAllStarships };