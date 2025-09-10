"use client";

import Link from "next/link";
import React, { useState,useEffect } from "react";
import { useRouter } from "next/navigation";
import { NextResponse } from "next/server";
import axios from "axios";
// import { axios } from "axios";

export default function LoginupPage() {
  const router = useRouter();
  const [user, setUser] = React.useState({
    email: "",
    password: "",
    username: "",
  });
  
  const [buttonDisabled, setButtonDisabled] = useState(false);
  const [loading,setLoading] = React.useState(false);

  const onLogin= async () => {
    try {
      setLoading(true)
      const response = await axios.post('/api/users/login',user);
      console.log("Login Sucessful",response.data);
      router.push('/profile')
      
      
    } catch (error:any) {
      return NextResponse.json({error:error.message},{status:500})
    }finally{
      setLoading(false)
    }
  };

  useEffect(() => {
      if (
        user.password.length > 0 &&
        user.email.length > 0
      ) {
        setButtonDisabled(false);
      } else {
        setButtonDisabled(true);
      }
    }, [user]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1 className="text-3xl">{loading ? 'Processing' : 'Login'} 😼</h1>
      <hr/>
        <label className="text-lg" htmlFor="Email">Email </label>
        <span>
          <input
            className="border-1-gray bg-gray-100 text-black p-1 rounded-md"
            type="Email"
            value={user.email}
            onChange={(e) => setUser({...user,email : e.target.value})}
          />
        </span>


        <label className="text-lg" htmlFor="Password">Password </label>
        <span>
          <input
            className="border-1-gray bg-gray-100 text-black p-1 rounded-md"
            type="Password"
            value={user.password}
            onChange={(e) => setUser({...user,password : e.target.value})}

          />
        </span>

      <button onClick={onLogin} className="mt-2 p-2 bg-orange-500 text-2xl rounded-lg ">{buttonDisabled ? "No Login" : "Login"}</button>

       <Link className="mt-2" href={"/signup"}>don't have an account yet ? Sign up😁</Link>
    </div>
  );
}
