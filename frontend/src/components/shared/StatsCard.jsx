import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react'; // Icônes de tendance
import './StatsCard.css'; // Le fichier CSS externe

// Composant StatsCard
const StatsCard = ({ title, value, change, trend, icon: Icon, color }) => {
  // Détermine la classe de couleur en fonction de la prop 'color'
  const cardColors = {
    blue: 'card-blue',
    green: 'card-green',
    purple: 'card-purple',
    orange: 'card-orange',
  };

  // Détermine la couleur et l'icône de tendance
  const trendClass = trend === 'up' ? 'trend-up' : 'trend-down';
  const TrendIcon = trend === 'up' ? TrendingUp : TrendingDown;

  return (
    <div className={`stats-card ${cardColors[color]}`}>
      <div className="stats-left">
        {Icon && <Icon className="stats-icon" />}
        <div>
          <p className="stats-title">{title}</p>
          <h3 className="stats-value">{value}</h3>
        </div>
      </div>
      <div className={`stats-trend ${trendClass}`}>
        <TrendIcon className="trend-icon" />
        <span>{change}</span>
      </div>
    </div>
  );
};

export default StatsCard;
