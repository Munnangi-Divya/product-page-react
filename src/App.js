

import React, { useState } from "react";
import Header from "./components/HeaderSection";
import FilterSidebar from "./components/FilterSidebar";
import ProductsGrid from "./components/ProductsGrid";
import Footer from "./components/Footer";
import "./App.css";

const sortOptions = [
  "RECOMMENDED",
  "NEWEST FIRST",
  "POPULAR",
  "PRICE : HIGH TO LOW",
  "PRICE : LOW TO HIGH"
];

function App() {
  const [showFilter, setShowFilter] = useState(true);
  const [sortOpen, setSortOpen] = useState(false);
  const [selectedSort, setSelectedSort] = useState(sortOptions[0]);

  return (
    <div className="container">
      <Header />
      <div className="toolbar-row">
        <div className="toolbar-left">
          <span className="toolbar-count">3425 ITEMS</span>
          <span
            className="toolbar-hide"
            onClick={() => setShowFilter((v) => !v)}
          >
            HIDE FILTER
          </span>
        </div>
        <div className="toolbar-right">
          <div className="sortbox">
            <span
              className="sort-selected"
              onClick={() => setSortOpen((o) => !o)}
            >
              {selectedSort}
              <span style={{ marginLeft: 7 }}>▼</span>
            </span>
            {sortOpen && (
              <div className="sort-dropdown">
                {sortOptions.map((opt) => (
                  <div
                    key={opt}
                    className={`sort-option${
                      selectedSort === opt ? " sort-checked" : ""
                    }`}
                    onClick={() => {
                      setSelectedSort(opt);
                      setSortOpen(false);
                    }}
                  >
                    {selectedSort === opt && <span>✔ </span>}
                    {opt}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="main-row">
        {showFilter && <FilterSidebar />}
        <ProductsGrid  colums={showFilter ? 3:4}/>
      </div>
      <Footer/>
    </div>
  );
}

export default App;