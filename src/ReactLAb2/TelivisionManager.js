import React, { Component } from "react";

// Functional Component → displays the list of televisions
function TelevisionList({ models }) {
  return (
    <div>
      <h2>Television Models</h2>
      <ul>
        {models.map((model, index) => (
          <li key={index}>{model}</li>
        ))}
      </ul>
    </div>
  );
}

// Class Component → manages state
class TelevisionManager extends Component {
  constructor(props) {
    super(props);
    this.state = {
      televisions: ["Samsung QLED", "Sony Bravia", "LG OLED"], // initial models
      newModel: "" // input field
    };
  }

  // Handle input typing
  handleChange = (event) => {
    this.setState({ newModel: event.target.value });
  };

  // Add a new television model
  addTelevision = () => {
    const { newModel, televisions } = this.state;
    if (newModel.trim() !== "") {
      this.setState({
        televisions: [...televisions, newModel], // using spread operator
        newModel: "" // clear input
      });
    }
  };

  render() {
    return (
      <div>
        <h1>Television Manager</h1>

        {/* Input and button */}
        <input
          type="text"
          placeholder="Enter television model"
          value={this.state.newModel}
          onChange={this.handleChange}
        />
        <button onClick={this.addTelevision}>Add Model</button>

        {/* Passing state to child component */}
        <TelevisionList models={this.state.televisions} />
      </div>
    );
  }
}

export default TelevisionManager;
