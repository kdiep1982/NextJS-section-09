import db from '@/lib/db';

export function createUser(email, password) {
  const user = db.prepare('INSERT INTO users (email, password) VALUES (?, ?)').run(email, password);
  return user.lastInsertRowid;
}

export function getUserByEmail(email) {
  const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
  return user;
}