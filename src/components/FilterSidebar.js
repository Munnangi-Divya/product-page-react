import React from "react";
import "../styles/FilterSidebas.css";

function FilterSidebar() {
  return (
    <aside className="filter-sidebar">
      <div className="filter-header">
        
      </div>
      <div className="filter-block">
        <label className="filter-checkbox">
          <input type="checkbox" /> CUSTOMIZIBLE
        </label>
      </div>
      <div className="filter-group">
        <div className="filter-title">IDEAL FOR</div>
        <select className="filter-select"><option>All</option><option>Men</option><option>Women</option><option>Baby & Kids</option></select>
      </div>
      <div className="filter-group">
        <div className="filter-title">OCCASION</div>
        <select className="filter-select"><option>All</option><option>Party</option><option>Office</option></select>
      </div>
      <div className="filter-group">
        <div className="filter-title">WORK</div>
        <select className="filter-select"><option>All</option><option>Casual</option><option>Formal</option></select>
      </div>
      <div className="filter-group">
        <div className="filter-title">FABRIC</div>
        <select className="filter-select"><option>All</option><option>Cotton</option><option>Jute</option></select>
      </div>
      <div className="filter-group">
        <div className="filter-title">SEGMENT</div>
        <select className="filter-select"><option>All</option><option>Luxury</option><option>Budget</option></select>
      </div>
      <div className="filter-group">
        <div className="filter-title">SUITABLE FOR</div>
        <select className="filter-select"><option>All</option><option>Travel</option><option>Daily</option></select>
      </div>
      <div className="filter-group">
        <div className="filter-title">RAW MATERIALS</div>
        <select className="filter-select"><option>All</option><option>Leather</option><option>Canvas</option></select>
      </div>
      <div className="filter-group">
        <div className="filter-title">PATTERN</div>
        <select className="filter-select"><option>All</option><option>Solid</option><option>Striped</option></select>
      </div>
    </aside>
  );
}

export default FilterSidebar;