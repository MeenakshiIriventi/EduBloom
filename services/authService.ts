
import { User } from '../types';

// Mock user database
const users: User[] = [
  { id: '1', username: 'student1', email: 'student1@example.com', role: 'student' },
  { id: '2', username: 'teacher1', email: 'teacher1@example.com', role: 'teacher' },
];
const passwords: { [key: string]: string } = {
    'student1': 'password123',
    'teacher1': 'teacherpass'
};


export const loginUser = (username: string, passwordInput: string): Promise<User> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const user = users.find(u => u.username === username);
      if (user && passwords[username] === passwordInput) {
        resolve(user);
      } else {
        reject(new Error('Invalid username or password'));
      }
    }, 500);
  });
};

export const registerUser = (username: string, email: string, passwordInput: string, role: 'student' | 'teacher'): Promise<User> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (users.find(u => u.username === username)) {
        reject(new Error('Username already exists'));
        return;
      }
      if (users.find(u => u.email === email)) {
        reject(new Error('Email already registered'));
        return;
      }
      const newUser: User = {
        id: String(users.length + 1),
        username,
        email,
        role,
      };
      users.push(newUser);
      passwords[username] = passwordInput;
      resolve(newUser);
    }, 500);
  });
};
