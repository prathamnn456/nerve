import React, { useState, useMemo } from 'react';
import './App.css';
import { dateArray, strategyArray } from './data';

function App() {
  const [selectedView, setSelectedView] = useState('Bullish');
  const [selectedDate, setSelectedDate] = useState(dateArray[0]);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  // Get strategies for the selected view and date
  const strategies = useMemo(() => {
    const viewData = strategyArray.find(item => item.View === selectedView);
    if (!viewData || !viewData.Value) return [];

    return viewData.Value[selectedDate] || [];
  }, [selectedView, selectedDate]);

  // Count strategy occurrences
  const strategyCounts = useMemo(() => {
    const counts = {};
    strategies.forEach(strategy => {
      counts[strategy] = (counts[strategy] || 0) + 1;
    });
    return counts;
  }, [strategies]);

  // Get unique strategy names sorted
  const uniqueStrategies = useMemo(() => {
    return Object.keys(strategyCounts).sort();
  }, [strategyCounts]);

  const handleViewChange = (view) => {
    setSelectedView(view);
  };

  const handleDateSelect = (date) => {
    setSelectedDate(date);
    setIsDropdownOpen(false);
  };

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  return (
    <div className="app">
      <header className="header">
        <div className="logo">nerve</div>
      </header>

      <main className="main-content">
        <div className="view-selector">
          {['Bullish', 'Bearish', 'RangeBound', 'Volatile'].map((view) => (
            <button
              key={view}
              className={`view-button ${selectedView === view ? 'active' : ''}`}
              onClick={() => handleViewChange(view)}
            >
              {view}
            </button>
          ))}
        </div>

        <div className="date-selector-container">
          <div className="date-dropdown" onClick={toggleDropdown}>
            <span className="date-display">{selectedDate}</span>
            <span className={`dropdown-arrow ${isDropdownOpen ? 'open' : ''}`}>
              ▼
            </span>
          </div>
          {isDropdownOpen && (
            <div className="date-dropdown-menu">
              {dateArray.map((date) => (
                <div
                  key={date}
                  className={`date-option ${selectedDate === date ? 'selected' : ''}`}
                  onClick={() => handleDateSelect(date)}
                >
                  {date}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="strategies-container">
          {uniqueStrategies.length > 0 ? (
            <div className="strategy-cards">
              {uniqueStrategies.map((strategy) => {
                const count = strategyCounts[strategy];
                return (
                  <div key={strategy} className="strategy-card">
                    <span className="strategy-name">{strategy}</span>
                    <span className="strategy-count">
                      • {count} {count === 1 ? 'Strategy' : 'Strategies'}
                    </span>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="empty-state">
              <div className="empty-state-text">There are no strategies for</div>
              <div className="empty-state-date">{selectedDate}</div>
            </div>
          )}
        </div>
      </main>

      <footer className="footer">
        <a href="https://www.nerve.io/solutions" className="footer-link">
          www.nerve.io/solutions
        </a>
      </footer>
    </div>
  );
}

export default App;
