import { getHeaders } from "@/lib/getHeaders";
import { getSession } from "@/lib/session"

export default async function page() {

    const session =await getSession();
    const headers = await getHeaders()

    console.log("session>>>", session.user)
    console.log("headers>>>", headers)

    const data = await fetch(process.env.NEXT_PUBLIC_APP_URL+ '/api/books',{
        method:'GET',
        headers
        
    
    }
    )

    console.log("data>>", await data.json())
  return (
    <div>page</div>
  )
}
