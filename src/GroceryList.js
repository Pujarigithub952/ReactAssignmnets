import React from "react";
import GroceryList from "./GroceryList";

function App() {
  const groceryItems = ["Rice", "Wheat", "Sugar", "Milk", "Oil"];

  return (
    <div>
      <GroceryList items={groceryItems} />
    </div>
  );
}

export default App;