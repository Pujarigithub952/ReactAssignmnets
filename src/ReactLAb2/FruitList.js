import React, { Component } from "react";

// Functional Component (Child) -> displays fruits
function FruitList({ fruits }) {
  return (
    <div>
      <h2>Fruit List</h2>
      <ul>
        {fruits.map((fruit, index) => (
          <li key={index}>{fruit}</li>
        ))}
      </ul>
    </div>
  );
}

// Class Component (Parent) -> manages state
class Fruits extends Component {
  constructor(props) {
    super(props);
    this.state = {
      fruits: ["Apple", "Banana", "Mango"], // initial fruits
      newFruit: "" // for input box
    };
  }

  // Handle input change
  handleChange = (event) => {
    this.setState({ newFruit: event.target.value });
  };

  // Add new fruit to state
  addFruit = () => {
    const { newFruit, fruits } = this.state;
    if (newFruit.trim() !== "") {
      this.setState({
        fruits: [...fruits, newFruit],
        newFruit: "" // clear input
      });
    }
  };

  render() {
    return (
      <div>
        <h1>Fruit Manager</h1>
        <input
          type="text"
          placeholder="Enter fruit name"
          value={this.state.newFruit}
          onChange={this.handleChange}
        />
        <button onClick={this.addFruit}>Add Fruit</button>

        {/* Pass fruits array to child component */}
        <FruitList fruits={this.state.fruits} />
      </div>
    );
  }
}

export default Fruits;
