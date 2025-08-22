import React from "react";
import GroceryList from "./GroceryList";
import Car from "./Car";
import Phone from "./Phone";
import SweetsList from "./SweetsList";
import Electronics from "./Electronics";
import CanteenMenu from "./CanteenMenu";
import JuiceList from "./JuiceList";
import Restaurant from "./Restaurant";
import TempleList from "./TempleList";
import TailorShop from "./TailorShop";

function App() {
  const groceries = ["Rice", "Wheat", "Sugar", "Milk", "Oil"];

  return (
    <div>
      <h1>React Assignment</h1>

      {/* 1. Grocery List Component */}
      <GroceryList items={groceries} />

      <hr />

      {/* 2. Car Component */}
      <Car brand="Toyota" model="Fortuner" color="Black" year="2022" />

      <hr />

      {/* 3. Phone Component */}
      <Phone brand="Samsung" model="Galaxy S23" price="75000" />
      <Phone brand="Apple" model="iPhone 15" price="120000" />

      <hr />
      {/* 4. SweetsList Component */}
      <SweetsList />

      <hr />
      {/* 5. Electronics Component */}
      <Electronics />

      <hr />
      {/* 6. CanteenMenu Component */}
      <CanteenMenu />

      <hr />
      {/* 7. JuiceList Component */}
      <JuiceList />

      <hr />
      {/* 8. Restaurant Component */}
      <Restaurant />

      <hr />
      {/* 9. TempleList Component */}
      <TempleList />

      <hr />
      {/* 10. TailorShop Component */}
      <TailorShop />
    </div>
  );
}

export default App;
