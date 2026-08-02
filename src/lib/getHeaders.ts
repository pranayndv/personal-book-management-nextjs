import { getSession } from "./session";

export async function getHeaders(): Promise<HeadersInit> {

const token = (await getSession()).token;

  const headers: HeadersInit = {
    "Content-Type": "application/json",
    "token": token ?? ""
  };


  return headers;
}