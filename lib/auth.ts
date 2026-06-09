import { API_URL } from "./api";

export async function login(username: string, password: string) {
  const res = await fetch(`${API_URL}/users/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
  const data = await res.json();
  if (data.token) {
    localStorage.setItem("jwt", data.token); 
  }
  return data;
}

export async function register(username: string, password: string) {
  const res = await fetch(`${API_URL}/users/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
  return res.json();
}

export function getToken() {
  return localStorage.getItem("jwt");
}

export function logout() {
  localStorage.removeItem("jwt");
}
