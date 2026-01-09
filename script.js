function submitFeedback() {
  const student_id = document.getElementById("student_id").value;
  const rating = document.getElementById("rating").value;
  const comments = document.getElementById("comments").value;

  fetch("http://localhost:4000/feedback", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      student_id,
      rating,
      comments
    })
  })
  .then(response => response.text())
  .then(data => {
    alert(data);
    loadFeedback();
  });
}

function loadFeedback() {
  fetch("http://localhost:4000/feedback")
    .then(response => response.json())
    .then(data => {
      let output = "";
      data.forEach(f => {
        output += `
          <div class="feedback">
            <b>Student ID:</b> ${f.student_id}<br>
            <b>Rating:</b> ${f.rating}<br>
            <b>Comment:</b> ${f.comments}
          </div>
        `;
      });
      document.getElementById("feedbackList").innerHTML = output;
    });
}

// Load feedback when page opens
loadFeedback();
