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
import { useRouter } from "next/navigation";

export default function ProfilePage() {
    const router = useRouter();

    const logout = async () => {
        try {
            await axios.get('/api/users/logout');
            router.push('/login');
        } catch (error: any) {
            console.error('Logout error:', error.message);
            alert('Failed to logout. Please try again.');
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen">
            <span className="bg-gray-300 p-4 text-black rounded-md text-5xl">Profile Page 👾</span>
            <button onClick={logout} className="p-2 bg-gray-700 text-2xl rounded-r-lg">Logout</button>
        </div>
    );
}
