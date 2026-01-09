import React, { useEffect, useState } from "react";

function App() {
  const [studentId, setStudentId] = useState("");
  const [rating, setRating] = useState("");
  const [comments, setComments] = useState("");
  const [feedbackList, setFeedbackList] = useState([]);

  // Load feedback when page loads
  useEffect(() => {
    fetchFeedback();
  }, []);

  const fetchFeedback = () => {
    fetch("http://localhost:4000/feedback")
      .then(res => res.json())
      .then(data => setFeedbackList(data));
  };

  const submitFeedback = () => {
    fetch("http://localhost:4000/feedback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        student_id: studentId,
        rating: rating,
        comments: comments
      })
    })
      .then(res => res.text())
      .then(msg => {
        alert(msg);
        setStudentId("");
        setRating("");
        setComments("");
        fetchFeedback();
      });
  };

  return (
    <div style={styles.body}>
      <div style={styles.container}>
        <h2>Student Feedback Form</h2>

        <input
          type="number"
          placeholder="Student ID"
          value={studentId}
          onChange={e => setStudentId(e.target.value)}
          style={styles.input}
        />

        <input
          type="number"
          placeholder="Rating (1-5)"
          value={rating}
          onChange={e => setRating(e.target.value)}
          style={styles.input}
        />

        <textarea
          placeholder="Enter feedback"
          value={comments}
          onChange={e => setComments(e.target.value)}
          style={styles.textarea}
        />

        <button onClick={submitFeedback} style={styles.button}>
          Submit Feedback
        </button>

        <h3>All Feedback</h3>

        {feedbackList.map((f, index) => (
          <div key={index} style={styles.feedback}>
            <b>Student ID:</b> {f.student_id}<br />
            <b>Rating:</b> {f.rating}<br />
            <b>Comment:</b> {f.comments}
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  body: {
    backgroundColor: "#f2f2f2",
    minHeight: "100vh",
    paddingTop: "30px"
  },
  container: {
    width: "400px",
    margin: "auto",
    backgroundColor: "#fff",
    padding: "20px",
    borderRadius: "5px",
    fontFamily: "Arial"
  },
  input: {
    width: "100%",
    padding: "8px",
    marginBottom: "8px"
  },
  textarea: {
    width: "100%",
    padding: "8px",
    marginBottom: "8px"
  },
  button: {
    width: "100%",
    padding: "10px",
    backgroundColor: "#007bff",
    color: "#fff",
    border: "none",
    cursor: "pointer",
    marginBottom: "15px"
  },
  feedback: {
    borderBottom: "1px solid #ccc",
    padding: "5px 0"
  }
};

export default App;