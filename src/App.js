import { useState } from "react";
import Filter from "./DateTable/Filter";
import Table from "./DateTable/Table";
import "./styles.css";

const initialData = [
  {
    title: "Work",
    dateValue: "01/08/2025",
  },
  {
    title: "Work",
    dateValue: "01/08/2025",
  },
  {
    title: "Work",
    dateValue: "01/07/2025",
  },
  {
    title: "Work",
    dateValue: "01/06/2025",
  },
  {
    title: "Work",
    dateValue: "01/05/2025",
  },
  {
    title: "Work",
    dateValue: "01/04/2025",
  },
  {
    title: "Work",
    dateValue: "01/03/2025",
  },
  {
    title: "Work",
    dateValue: "01/02/2025",
  },
  {
    title: "Work",
    dateValue: "01/01/2025",
  },
];
export default function App() {
  const [dates, setDates] = useState(initialData);
  const [selectedFilter, setSelectedFilter] = useState("");
  return (
    <div className="App">
      <Filter
        setSelectedFilter={setSelectedFilter}
        selectedFilter={selectedFilter}
        setDates={setDates}
        dates={dates}
      />
      <Table dates={dates} />
    </div>
  );
}
