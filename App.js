import React from "react";
import Sortable from "./sortable";  // import your sortable.js component

function App() {
  return (
    <div className="App">
      <h1>Employee Sortable Table</h1>
      <Sortable />  {/* render the table component */}
    </div>
  );
}

export default App;
