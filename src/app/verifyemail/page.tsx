"use client";

import Link from "next/link";
import React, { useState, useEffect } from "react";
import axios from "axios";

export default function verifyEmailPage() {
  const [token, setToken] = useState("");
  const [error, setError] = useState(false);
  const [verified, setVerified] = useState(false);

  const verifyUserEmail = async () => {
    try {
      await axios.post("api/users/verifyemail", { token });
      setVerified(true)
    } catch (error: any) {
      setError(true);
      console.log(error.response.data);
    }
  };

  useEffect(() => {
    const urlToken = window.location.search.split("=")[1];
    setToken(urlToken || "");
  }, []);

  useEffect(() => {
    if (token.length > 0) {
      verifyUserEmail();
    }
  }, [token]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1 className="text-2xl">Verify Email</h1>
      <h2 className="text-xl bg-orange-400 p-3 rounded-lg">
        {token ? `${token}` : "No Token"}
      </h2>
      {verified && (
        <div>
          <h2 className="text-2xl bg-blue-300">Email Verified</h2>
          <Link className="bg-green-400" href={"/login"}>login</Link>
        </div>
      )}
      {error && (
        <div>
          <h2 className="text-2xl bg-red-500 rounded-lg">Error</h2>
        </div>
      )}
    </div>
  );
}
