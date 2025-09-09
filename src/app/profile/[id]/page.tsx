export default function UserProfilePage({params} :any){
    return (
     <div>
        <div className="flex items-center justify-center h-screen">
            <span className="bg-gray-300 p-3 text-black rounded-md text-3xl ">Profile Page 👾 <span className="capitalize">{params.id}</span></span>
        </div>
     </div>
    )
}