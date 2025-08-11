import React from "react";

const Filter = ({ setSelectedFilter, selectedFilter, setDates, dates }) => {
  const handleFilter = (days) => {
    const currentDate = new Date();
    const priorDate = new Date();
    priorDate.setDate(currentDate.getDate() - 30);

    const filteredDates = dates.filter((item) => {
      const [day, month, year] = item.dateValue.split("/");
      const itemDate = new Date(`${year}-${month}-${day}`);
      return itemDate >= priorDate && itemDate <= currentDate;
    });

    setDates(filteredDates);
  };
  const onSelectDates = (e) => {
    e.preventDefault();
    setSelectedFilter(e.target.value);
    console.log("selectedFilter", e.target.value);
    if (e.target.value === "30" || e.target.value === "60") {
      handleFilter(e.target.value);
    }
  };
  return (
    <div className="filter-block container">
      <select onChange={(e) => onSelectDates(e)}>
        <option value="30">Last 30 days</option>
        <option value="60">Last 60 days</option>
        <option value="custom">Custom</option>
      </select>
      {selectedFilter === "custom" ? (
        <div className="choosen-block">
          <div>
            <label>From</label>
            <input type="date" />
          </div>
          <div>
            <label>To</label>
            <input type="date" />
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default Filter;
