'use server';

import { createAuthSession } from '@/lib/auth';
import { hashUserPassword } from '@/lib/hash';
import { createUser } from '@/lib/user';
import { redirect } from 'next/navigation';
import {getUserByEmail} from '@/lib/user';
import {verifyPassword} from '@/lib/hash';
import { destroySession } from '@/lib/auth';

export async function signup(prevState,formData) {
  // Invalidate the user's session or authentication token here
  // This is a placeholder implementation; replace it with your actual logout logic
  const email = formData.get('email');
  const password = formData.get('password');

  let errors = {};

  if (!email.includes('@')) {
    errors.email = 'Please enter a valid email address.';
  }

  if (password.trim().length < 8) {
    errors.password = 'Password must be at least 8 characters long.';
  }

  if (Object.keys(errors).length > 0) {
    return { errors, };
  }

  // Proceed with the signup logic (e.g., create a new user)
  // This is a placeholder implementation; replace it with your actual signup logic
  const hashedPassword = hashUserPassword(password);
  try{
    const id =  createUser(email, hashedPassword);
    await createAuthSession(id);
    redirect('/training');
  } catch (error) {
    if (error.code === 'SQLITE_CONSTRAINT_UNIQUE') 
      return {
        errors: {
            email: 'Email already exists.'
        } 
    };
    throw error;
  }
}

export async function login(prevState,formData) {
  // Implement your login logic here
  // This is a placeholder implementation; replace it with your actual login logic
  const email = formData.get('email');
  const password = formData.get('password');

  const existingUser = getUserByEmail(email);

  if (!existingUser) {
    return {
      errors: {
        email: 'No account found with this email address.',
      },
    };
  }

  const isValidPassword = verifyPassword(existingUser.password,password);

  if (!isValidPassword) {
    return {
      errors: {
        password: 'Incorrect password. Please try again.',
      },
    };
  }

  await createAuthSession(existingUser.id);
  redirect('/training');
  
}

export async function auth(mode,prevState,formData) {
  if(mode === 'login'){
    return login(prevState,formData);
  } else {
    return signup(prevState,formData);
  }
}

export async function logout() {
  // Invalidate the user's session or authentication token here
  // This is a placeholder implementation; replace it with your actual logout logic
  // For example, you might clear a cookie or session data

  // After logging out, redirect the user to the homepage or login page
  await destroySession();
  redirect('/');
}