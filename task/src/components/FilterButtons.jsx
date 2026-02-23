import { useState } from "react";

function FilterButtons({ setFilter }) {
  const [active, setActive] = useState("all");

  const changeFilter = (type) => {
    setFilter(type);
    setActive(type);
  };

  return (
    <div className="filter-group">
      <button
        className={`filter-btn ${active === "all" ? "active" : ""}`}
        onClick={() => changeFilter("all")}
      >
        All
      </button>

      <button
        className={`filter-btn ${active === "active" ? "active" : ""}`}
        onClick={() => changeFilter("active")}
      >
        Active
      </button>

      <button
        className={`filter-btn ${active === "completed" ? "active" : ""}`}
        onClick={() => changeFilter("completed")}
      >
        Done
      </button>
    </div>
  );
}

export default FilterButtons;