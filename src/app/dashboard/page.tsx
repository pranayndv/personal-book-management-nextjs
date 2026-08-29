import { getHeaders } from "@/lib/getHeaders";
import { getSession } from "@/lib/session";

export default async function page() {
  const session = await getSession();
  const headers = await getHeaders();

  const data = await fetch(process.env.NEXT_PUBLIC_APP_URL + "/api/books", {
    method: "GET",
    headers,
  });

  return <div>page</div>;
}
