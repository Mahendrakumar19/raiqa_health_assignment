import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [counter, setCounter] = useState(0);
  const [list, setList] = useState(() => {
    const saved = localStorage.getItem("numberList");
    return saved ? JSON.parse(saved) : [];
  });
  const [sortAsc, setSortAsc] = useState(true);

  useEffect(() => {
    localStorage.setItem("numberList", JSON.stringify(list));
  }, [list]);

  const increment = () => setCounter(counter + 1);

  const decrement = () => {
    if (counter > 0) {
      setCounter(counter - 1);
    }
  };

  const addToList = () => {
    if (counter > 0) {
      if (!list.includes(counter)) {
        setList([...list, counter]);
      }
      setCounter(0);
    }
  };

  const toggleSort = () => setSortAsc(!sortAsc);

  const resetList = () => setList([]);

  const sortedList = list.slice().sort((a, b) => (sortAsc ? a - b : b - a));

  return (
    <div style={{ textAlign: "center", marginTop: "200px" }}>
      <h2>Counter App</h2>

      <div style={{ marginBottom: "20px" }}>
        <button onClick={decrement} style={{ marginRight: "50px" }}>-</button>
        <span style={{ margin: "0 10px" }}>{counter}</span>
        <button onClick={increment} style={{ marginLeft: "50px" }}>+</button>
        <button onClick={addToList} style={{ marginLeft: "50px" }}>Add</button>
      </div>

      <div style={{ marginBottom: "20px" }}>
        <button onClick={toggleSort}>
          Sort: {sortAsc ? "Ascending" : "Descending"}
        </button>
        <button onClick={resetList} style={{ marginLeft: "25px" }}>
          Reset List
        </button>
      </div>

      {/* List display */}
      <ul style={{ listStyle: "none", padding: 0 }}>
        {sortedList.map((num, idx) => (
          <li
            key={idx}
            style={{
              background:
                list.length > 0 && num === Math.max(...list)
                  ? "lightgreen"
                  : list.length > 0 && num === Math.min(...list)
                    ? "lightcoral"
                    : "#f0f0f0",
              margin: "5px auto",
              width: "100px",
              borderRadius: "4px",
              padding: "4px"
            }}
          >
            {num}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
