import React, { useState } from "react";
import "./App.css";

function App() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [workshop, setWorkshop] = useState("");

  const [participants, setParticipants] = useState([]);
  const [message, setMessage] = useState("");

  // Submit Function
  const handleSubmit = (e) => {
    e.preventDefault();

    // Validation
    if (!name || !email || !phone || !workshop) {
      setMessage("Please fill all fields");
      return;
    }

    // Duplicate Email Check
    const duplicate = participants.find(
      (participant) => participant.email === email
    );

    if (duplicate) {
      setMessage("Participant already registered!");
      return;
    }

    // New Participant
    const newParticipant = {
      name,
      email,
      phone,
      workshop,
    };

    // Add Participant
    setParticipants([...participants, newParticipant]);

    // Success Message
    setMessage(
      `Registration successful for ${name}`
    );

    // Clear Fields
    setName("");
    setEmail("");
    setPhone("");
    setWorkshop("");
  };

  return (
    <div className="container">

      <h1>
        Workshop Registration & Confirmation
      </h1>

      {/* Form */}
      <form onSubmit={handleSubmit} className="form">

        {/* Name */}
        <input
          type="text"
          placeholder="Enter Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        {/* Email */}
        <input
          type="email"
          placeholder="Enter Your Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        {/* Phone */}
        <input
          type="text"
          placeholder="Enter Phone Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        {/* Workshop Dropdown */}
        <select
          value={workshop}
          onChange={(e) => setWorkshop(e.target.value)}
        >
          <option value="">
            Select Workshop
          </option>

          <option value="Java">
            Java
          </option>

          <option value="Python">
            Python
          </option>

          <option value="Artificial Intelligence">
            Artificial Intelligence
          </option>

          <option value="Web Development">
            Web Development
          </option>

        </select>

        {/* Button */}
        <button type="submit">
          Register Now
        </button>

      </form>

      {/* Success Message */}
      {message && (
        <p className="message">
          {message}
        </p>
      )}

      {/* Participant List */}
      <h2>Participant List</h2>

      <table>

        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Workshop</th>
          </tr>
        </thead>

        <tbody>

          {participants.map((participant, index) => (
            <tr key={index}>
              <td>{participant.name}</td>
              <td>{participant.email}</td>
              <td>{participant.phone}</td>
              <td>{participant.workshop}</td>
            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
}

export default App;