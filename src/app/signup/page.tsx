"use client";

import Link from "next/link";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
// import { axios } from "axios";

export default function SignupPage() {
  const [user, setUser] = React.useState({
    email: "",
    password: "",
    username: "",
  });

  const onSignup = async () => {};

  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1 className="text-3xl">signUp 🫣</h1>
      <hr />
        <label className="text-lg" htmlFor="username">Username </label>
        <span>
          <input
            className="border-1-gray bg-gray-100 text-black p-1 rounded-md"
            type="text"
            value={user.username}
            onChange={(e) => setUser({...user,username : e.target.value})}
          />
        </span>
 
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

      <button onClick={onSignup} className="mt-2 p-2 bg-orange-500 text-2xl rounded-lg ">Sign Up</button>

       <Link className="mt-2" href={"/login"}>Already did ? oh then you can login here 😁</Link>
    </div>
  );
}
