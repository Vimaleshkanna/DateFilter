import React from "react";

const Table = ({ dates }) => {
  console.log("dates", dates);
  const getTableContent = () => {
    return dates?.map((date, index) => {
      return (
        <tr>
          <td>{index + 1}</td>
          <td>{date?.title}</td>
          <td>{date?.dateValue}</td>
        </tr>
      );
    });
  };
  return (
    <div className="container">
      <table>
        <tr>
          <th>#</th>
          <th>Title</th>
          <th>Date</th>
        </tr>
        {getTableContent()}
      </table>
    </div>
  );
};

export default Table;
