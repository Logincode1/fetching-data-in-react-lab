import StarshipCard from '../StarshipCard/StarshipCard';

/// StarshipList component - renders a list of starship cards by mapping over starships array
const StarshipList = ({ starships }) => {
  return (
    <div className="starship-list">
      {starships.map((starship, index) => (                                                                 // Map over starships array and render a StarshipCard for each
        <StarshipCard key={index} starship={starship} />
      ))}
    </div>
  );
};

export default StarshipList;