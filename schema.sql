-- À exécuter dans l'éditeur SQL de Neon
CREATE TABLE students (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) UNIQUE NOT NULL
);

INSERT INTO students (name, email) VALUES
('Ahmed', 'ahmed@example.com'),
('Yasmine', 'yasmine@example.com');

SELECT * FROM students;
