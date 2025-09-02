import bcrypt from 'bcrypt';

const password = 'fopa';
const saltRounds = 10;

bcrypt.hash(password, saltRounds, (err, hash) => {
  if (err) console.error('Error hashing password:', err);
  else console.log('Hashed password:', hash);
});