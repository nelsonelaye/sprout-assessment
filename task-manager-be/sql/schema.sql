CREATE TABLE tasks (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  status VARCHAR(20) NOT NULL DEFAULT 'Pending'
    CHECK (status IN ('Pending', 'In Progress', 'Completed')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Seed DB with sample tasks
INSERT INTO tasks (title, description, status) VALUES
  ('Stay hydrated', 'Drink water throughout the day', 'In Progress'),
  ('Go Shopping', 'Buy groceries for the week', 'Completed'),
  ('Medical Appointment', 'Keep your scheduled doctor visit', 'Pending'),
  ('Clean the House', 'Tidy up and organize living space', 'In Progress'),
  ('Cook Dinner', 'Prepare a healthy meal for the family', 'Completed'),
  ('Pay Bills', 'Settle monthly utility and credit card bills', 'Pending'),
  ('Plan Vacation', 'Research destinations and make travel arrangements', 'Pending');
