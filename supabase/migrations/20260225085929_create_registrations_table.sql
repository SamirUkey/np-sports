/*
  # Student Registrations Schema

  1. New Tables
    - `registrations`
      - `id` (uuid, primary key)
      - `name` (text, required) - Student's full name
      - `email` (text, required) - Student's email address
      - `phone` (text, required) - Student's phone number
      - `sport` (text, required) - Selected sport program
      - `age` (integer, required) - Student's age
      - `created_at` (timestamptz) - Registration timestamp

  2. Security
    - Enable RLS on `registrations` table
    - Add policy for public insert (allow anyone to register)
    - Add policy for authenticated admin read access
*/

CREATE TABLE IF NOT EXISTS registrations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  sport text NOT NULL,
  age integer NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE registrations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public registration submissions"
  ON registrations
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Allow authenticated users to view registrations"
  ON registrations
  FOR SELECT
  TO authenticated
  USING (true);