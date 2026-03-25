import React from "react";
import ComplaintForm from "../components/ComplaintForm";

function Home() {
  return (
    <div className="container">

      <h1>🛡 SafeVoice</h1>
      <p>Report harassment safely and anonymously</p>

      <div className="card">
        <ComplaintForm />
      </div>

    </div>
  );
}

export default Home;