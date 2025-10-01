export const StatCard = ({ icon, title, value, description }) => (
  <div className="stat-card">
    <div className="stat-card-icon">
      <span className="material-symbols-outlined">{icon}</span>
    </div>
    <div className="stat-card-info">
      <h3 className="stat-card-title">{title}</h3>
      <p className="stat-card-value">{value}</p>
      <p className="stat-card-description">{description}</p>
    </div>
  </div>
);
