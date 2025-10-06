// "use client";
// import axios from "axios"
// import { useRouter } from "next/navigation";
// import { NextResponse } from "next/server"

// export default function ProfilePage(){
//     const router = useRouter();
//     const logout = async () => {
//         try {
//             await axios.get('/api/users/logout');
//             router.push('/login');
//         } catch (error:any) {
//             console.log(error.message);
//             return NextResponse.json({error:error.message},{status:500})
//         }
        
//     }
//     return (
//      <div>
//         <div className="flex items-center justify-center min-h-screen">
//             <span className="bg-gray-300 p-4 text-black rounded-md text-5xl ">Profile Page 👾</span>
//             <button onClick={logout} className="p-2 bg-gray-700 text-2xl rounded-r-lg">Logout</button>
//         </div>
//      </div>
//     )
// }

"use client";
import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { NextResponse } from "next/server";
import { useState } from "react";

export default function ProfilePage() {
    const router = useRouter();
    const [data,setData] = useState('nothing');

    const logout = async () => {
        try {
            await axios.get('/api/users/logout');
            router.push('/login');
        } catch (error: any) {
            console.error('Logout error:', error.message);
            alert('Failed to logout. Please try again.');
        }
    };

    const getDetails = async () => {
        try {
            const res = await axios.get("api/users/me");
            console.log(res.data);
            setData(res.data.data._id);
        } catch (error:any) {
            return NextResponse.json({error:error.message})
        }
    }

    return (
        <div>
            <div className="flex items-center justify-center min-h-screen">
                <h2>{data === "nothing" ? "nothing" : <Link href={`/profile/${data}`}>{data}</Link> }</h2>
            <span className="bg-gray-300 p-4 text-black rounded-md text-5xl">Profile Page 👾</span>
            <button onClick={logout} className="p-2 bg-gray-700 text-2xl rounded-r-lg">Logout</button>
            <button className="p-1 bg-green-400 rounded" onClick={getDetails}>Get UserDetails</button>
        </div>
        </div>
    );
}

