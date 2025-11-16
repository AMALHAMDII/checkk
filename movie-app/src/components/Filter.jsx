function Filter({ setTitleFilter, setRatingFilter }) {
  return (
    <div className="filter">
      <input
        type="text"
        placeholder="Rechercher par titre..."
        onChange={(e) => setTitleFilter(e.target.value)}
      />
      <input
        type="number"
        min="0"
        max="10"
        placeholder="Note minimale"
        onChange={(e) => setRatingFilter(e.target.value)}
      />
    </div>
  );
}

export default Filter;
