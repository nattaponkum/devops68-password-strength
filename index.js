const express = require('express');
const app = express();

app.get('/check', (req, res) => {
  const { password } = req.query;
  if (!password) return res.status(400).json({ error: 'Missing password parameter' });
  
  let strength = 0;
  const feedback = [];
  
  if (password.length >= 8) strength += 1;
  else feedback.push('Use at least 8 characters');
  
  if (/[a-z]/.test(password)) strength += 1;
  else feedback.push('Add lowercase letters');
  
  if (/[A-Z]/.test(password)) strength += 1;
  else feedback.push('Add uppercase letters');
  
  if (/[0-9]/.test(password)) strength += 1;
  else feedback.push('Add numbers');
  
  if (/[!@#$%^&*]/.test(password)) strength += 1;
  else feedback.push('Add special characters');
  
  const level = strength < 2 ? 'Weak' : strength < 4 ? 'Medium' : 'Strong';
  res.json({ strength, level, feedback });
});

app.listen(3028, () => console.log('Password Strength Checker API on port 3028'));
