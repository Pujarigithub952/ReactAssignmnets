import React, { Component } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

class AccessoriesForm extends Component {
  constructor(props) {
    super(props);
    this.state = {
      accessoryName: "",
      description: "",
      category: "",
      brand: "",
      available: false,
      warranty: "",
      submitted: false,
    };
  }

  handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    this.setState({
      [name]: type === "checkbox" ? checked : value,
    });
  };

  handleSubmit = (e) => {
    e.preventDefault();
    this.setState({ submitted: true });
  };

  render() {
    const {
      accessoryName,
      description,
      category,
      brand,
      available,
      warranty,
      submitted,
    } = this.state;

    return (
      <div className="container mt-5">
        <div className="card shadow p-4">
          <h3 className="text-center mb-4">Accessories Form</h3>
          <form onSubmit={this.handleSubmit}>
            {/* Text input */}
            <div className="form-group mb-3">
              <label>Accessory Name</label>
              <input
                type="text"
                className="form-control"
                name="accessoryName"
                value={accessoryName}
                onChange={this.handleChange}
                placeholder="Enter accessory name"
                required
              />
            </div>

            {/* Textarea */}
            <div className="form-group mb-3">
              <label>Description</label>
              <textarea
                className="form-control"
                name="description"
                value={description}
                onChange={this.handleChange}
                placeholder="Enter description"
                rows="3"
                required
              ></textarea>
            </div>

            {/* Select */}
            <div className="form-group mb-3">
              <label>Category</label>
              <select
                className="form-control"
                name="category"
                value={category}
                onChange={this.handleChange}
                required
              >
                <option value="">Select category</option>
                <option value="Electronics">Electronics</option>
                <option value="Fashion">Fashion</option>
                <option value="Home">Home</option>
                <option value="Sports">Sports</option>
              </select>
            </div>

            {/* Radio */}
            <div className="form-group mb-3">
              <label>Brand</label>
              <div>
                <div className="form-check form-check-inline">
                  <input
                    type="radio"
                    className="form-check-input"
                    name="brand"
                    value="Brand A"
                    checked={brand === "Brand A"}
                    onChange={this.handleChange}
                  />
                  <label className="form-check-label">Brand A</label>
                </div>
                <div className="form-check form-check-inline">
                  <input
                    type="radio"
                    className="form-check-input"
                    name="brand"
                    value="Brand B"
                    checked={brand === "Brand B"}
                    onChange={this.handleChange}
                  />
                  <label className="form-check-label">Brand B</label>
                </div>
              </div>
            </div>

            {/* Checkbox */}
            <div className="form-group mb-3">
              <div className="form-check">
                <input
                  type="checkbox"
                  className="form-check-input"
                  name="available"
                  checked={available}
                  onChange={this.handleChange}
                />
                <label className="form-check-label">Available in stock</label>
              </div>
            </div>

            {/* Number */}
            <div className="form-group mb-3">
              <label>Warranty (in years)</label>
              <input
                type="number"
                className="form-control"
                name="warranty"
                value={warranty}
                onChange={this.handleChange}
                placeholder="Enter warranty period"
                min="0"
              />
            </div>

            {/* Submit */}
            <button type="submit" className="btn btn-primary w-100">
              Submit
            </button>
          </form>
        </div>

        {/* Display Table */}
        {submitted && (
          <div className="card mt-4 shadow p-4">
            <h4 className="text-center mb-3">Submitted Accessory Details</h4>
            <table className="table table-bordered">
              <thead className="table-dark">
                <tr>
                  <th>Accessory Name</th>
                  <th>Description</th>
                  <th>Category</th>
                  <th>Brand</th>
                  <th>Available</th>
                  <th>Warranty</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>{accessoryName}</td>
                  <td>{description}</td>
                  <td>{category}</td>
                  <td>{brand}</td>
                  <td>{available ? "Yes" : "No"}</td>
                  <td>{warranty} years</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>
    );
  }
}

export default AccessoriesForm;
