import React, { Component } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

class MarriageForm extends Component {
  constructor(props) {
    super(props);
    this.state = {
      brideName: "",
      groomName: "",
      date: "",
      venue: "",
      submitted: false,
    };
  }

  handleChange = (e) => {
    this.setState({
      [e.target.name]: e.target.value,
    });
  };

  handleSubmit = (e) => {
    e.preventDefault();
    this.setState({ submitted: true });
  };

  render() {
    const { brideName, groomName, date, venue, submitted } = this.state;

    return (
      <div className="container mt-5">
        <div className="card shadow p-4">
          <h3 className="text-center mb-4">Marriage Form</h3>
          <form onSubmit={this.handleSubmit}>
            <div className="form-group mb-3">
              <label>Bride Name</label>
              <input
                type="text"
                className="form-control"
                name="brideName"
                value={brideName}
                onChange={this.handleChange}
                placeholder="Enter Bride Name"
                required
              />
            </div>

            <div className="form-group mb-3">
              <label>Groom Name</label>
              <input
                type="text"
                className="form-control"
                name="groomName"
                value={groomName}
                onChange={this.handleChange}
                placeholder="Enter Groom Name"
                required
              />
            </div>

            <div className="form-group mb-3">
              <label>Marriage Date</label>
              <input
                type="date"
                className="form-control"
                name="date"
                value={date}
                onChange={this.handleChange}
                required
              />
            </div>

            <div className="form-group mb-3">
              <label>Venue</label>
              <input
                type="text"
                className="form-control"
                name="venue"
                value={venue}
                onChange={this.handleChange}
                placeholder="Enter Venue"
                required
              />
            </div>

            <button type="submit" className="btn btn-primary w-100">
              Submit
            </button>
          </form>
        </div>

        {submitted && (
          <div className="card mt-4 shadow p-4">
            <h4 className="text-center mb-3">Marriage Details</h4>
            <p><strong>Bride Name:</strong> {brideName}</p>
            <p><strong>Groom Name:</strong> {groomName}</p>
            <p><strong>Date:</strong> {date}</p>
            <p><strong>Venue:</strong> {venue}</p>
          </div>
        )}
      </div>
    );
  }
}

export default MarriageForm;
