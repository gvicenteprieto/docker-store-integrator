CREATE TABLE IF NOT EXISTS productos (
  id INT PRIMARY KEY,
  title VARCHAR(255),
  price DECIMAL(10,2),
  category VARCHAR(100),
  description TEXT
);