import { useState } from "react";
import "./App.css";
import "./DisplayName.css";

function DisplayName() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: ""
  });

  const [fullName, setFullName] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.firstName && formData.lastName) {
      setFullName(formData.firstName + " " + formData.lastName);
    }
  };

  return (
    <div className="container">
        <hr className="top-line" />
      <h1>Full Name Display</h1>

      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <label>First Name:</label>
          <input
            type="text"
            name="firstName"
            required
            value={formData.firstName}
            onChange={handleChange}
          />
        </div>

        <div className="form-row">
          <label>Last Name:</label>
          <input
            type="text"
            name="lastName"
            required
            value={formData.lastName}
            onChange={handleChange}
          />
        </div>

        <button type="submit">Submit</button>
      </form>

      {fullName && <div className="result">Full Name: {fullName}</div>}
    </div>
  );
}

export default DisplayName;
