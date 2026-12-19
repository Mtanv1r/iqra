import React, { use } from 'react';
    // get expected email 
    import { auth } from "@/app/lib/auth"; // path to your Better Auth server instance
import { headers } from "next/headers";


const page = async () => {


const session = await auth.api.getSession({
    headers: await headers() 
})


const user=session?.user
const res=await fetch(`http://localhost:9999/my-books/${user?.email}`)
const data = await res.json()
console.log(data)



    return (
        <div>
            my books
        </div>
    );
};

export default page;