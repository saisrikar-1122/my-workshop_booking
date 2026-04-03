function WorkshopCard({ title, date, desc }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <p className="date">{date}</p>
      <p>{desc}</p>
      <button className="secondary-btn">Register</button>
    </div>
  );
}

export default WorkshopCard;