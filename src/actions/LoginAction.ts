"use server"


import { getSession } from "@/lib/session";
import { LoginType } from "@/schema/LoginSchema";
import { RegisterFormType } from "@/schema/UserSchema";


export async function loginAction(
  data: LoginType
){
    
  const response = await fetch(`${process.env.NEXT_PUBLIC_APP_URL}/api/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (result.success && result.user) {
    const session = await getSession();

    session.user = result.user;
    session.token = result.token; 
    session.isLoggedIn = true;

    await session.save();
  }

  return result;
}

export async function registerAction(
  data: RegisterFormType
){
    
  const response = await fetch(`${process.env.NEXT_PUBLIC_APP_URL}/api/auth/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  const result = await response.json();
  return result;
}