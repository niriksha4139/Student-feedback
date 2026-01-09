-- database.sql


CREATE DATABASE student_feedback;
USE student_feedback;

CREATE TABLE feedback (
  feedback_id INT AUTO_INCREMENT PRIMARY KEY,
  student_id INT,
  rating INT,
  comments VARCHAR(255),
  feedback_date DATE
);
