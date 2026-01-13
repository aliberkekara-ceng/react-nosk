import { useState } from "react";
import { useFilters } from "../hooks/useFilters";

function FilterBar() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const {
    searchQuery,
    status,
    sortBy,
    setSearchQuery,
    setStatusFilter,
    setSortBy,
    resetFilters,
  } = useFilters();

  return (
    <div className="filter-bar-container">
      <div className="search-wrapper">
        <svg
          className="search-icon"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M21 21L15.0001 15M17 10C17 13.866 13.866 17 10 17C6.13401 17 3 13.866 3 10C3 6.13401 6.13401 3 10 3C13.866 3 17 6.13401 17 10Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <input
          type="text"
          placeholder="Ara: Notlar, Görevler..."
          className="search-input"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="filter-actions">
        <div className="filter-group">
          <button
            type="button"
            className={`filter-chip ${status === "all" ? "active" : ""}`}
            onClick={(e) => {
              e.preventDefault();
              setStatusFilter("all");
            }}
          >
            Tümü
          </button>
          <button
            type="button"
            className={`filter-chip ${status === "active" ? "active" : ""}`}
            onClick={(e) => {
              e.preventDefault();
              setStatusFilter("active");
            }}
          >
            Bekleyen
          </button>
          <button
            type="button"
            className={`filter-chip ${status === "completed" ? "active" : ""}`}
            onClick={(e) => {
              e.preventDefault();
              setStatusFilter("completed");
            }}
          >
            Tamamlanan
          </button>
        </div>

        <div className="settings-dropdown-wrapper">
          <button
            type="button"
            className={`icon-btn filter-settings-btn ${
              isDropdownOpen ? "active" : ""
            }`}
            onClick={(e) => {
              e.preventDefault();
              setIsDropdownOpen(!isDropdownOpen);
            }}
            title="Filtre Ayarları"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M3 6H21M7 12H17M10 18H14"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          {isDropdownOpen && (
            <div className="filter-dropdown-menu">
              <div className="dropdown-section">
                <span className="dropdown-label">Sıralama</span>
                <button
                  type="button"
                  className={`dropdown-item ${
                    sortBy === "date_desc" ? "selected" : ""
                  }`}
                  onClick={(e) => {
                    e.preventDefault();
                    setSortBy("date_desc");
                    setIsDropdownOpen(false);
                  }}
                >
                  En Yeni
                </button>
                <button
                  type="button"
                  className={`dropdown-item ${
                    sortBy === "date_asc" ? "selected" : ""
                  }`}
                  onClick={(e) => {
                    e.preventDefault();
                    setSortBy("date_asc");
                    setIsDropdownOpen(false);
                  }}
                >
                  En Eski
                </button>
                <button
                  type="button"
                  className={`dropdown-item ${
                    sortBy === "alpha_asc" ? "selected" : ""
                  }`}
                  onClick={(e) => {
                    e.preventDefault();
                    setSortBy("alpha_asc");
                    setIsDropdownOpen(false);
                  }}
                >
                  A'dan Z'ye
                </button>
              </div>
              <div className="dropdown-divider"></div>
              <button
                type="button"
                className="dropdown-item reset-btn"
                onClick={(e) => {
                  e.preventDefault();
                  resetFilters();
                  setIsDropdownOpen(false);
                }}
              >
                Filtreleri Sıfırla
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default FilterBar;
