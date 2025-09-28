
/// StarshipCard component - displays individual starship information in a card format
const StarshipCard = ({ starship }) => {
  return (
    <div className="starship-card">
      <h3>{starship.name}</h3>
      <div className="starship-info">
        <p><b>Class:</b> {starship.starship_class}</p>
        <p><b>Manufacturer:</b> {starship.manufacturer}</p>
        <p><b>Model:</b> {starship.model}</p>
      </div>
    </div>
  );
};

export default StarshipCard;