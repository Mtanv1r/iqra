"use client";

import React, { useState } from "react";
import Link from "next/link";
import { authClient } from "../lib/auth-client";
import { toast } from "react-hot-toast";
import { name } from "next/dist/server/ci-info";
import { email } from "better-auth";
// import { redirect } from "next/dist/client/components/navigation";
import { redirect } from "next/navigation";

const css = `
.su-wrap { display: flex; justify-content: center; padding: 24px 16px; }
.su-form { width: 100%; max-width: 460px; display: flex; flex-direction: column; gap: 18px; padding: 32px 28px; background: rgba(255,255,255,0.06); border: 1px solid rgba(212,175,55,0.35); border-radius: 16px; backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); color: #f5efdc; }
.su-title { margin: 0; text-align: center; font-size: 28px; color: #d4af37; }
.su-field { display: flex; flex-direction: column; gap: 6px; }
.su-label { font-size: 14px; color: #d4af37; }
.su-input { width: 100%; box-sizing: border-box; padding: 10px 12px; background: rgba(255,255,255,0.08); border: 1px solid rgba(212,175,55,0.35); border-radius: 8px; color: #f5efdc; font-size: 15px; font-family: inherit; }
.su-input::placeholder { color: rgba(245,239,220,0.5); }
.su-input:focus { outline: none; border-color: #d4af37; box-shadow: 0 0 0 2px rgba(212,175,55,0.25); }
.su-input.invalid { border-color: #ff8a80; }
.su-error { margin: 0; font-size: 13px; color: #ff8a80; }
.su-btn { padding: 12px; background: #d4af37; color: #06251f; border: 0; border-radius: 8px; font-size: 16px; font-weight: 600; cursor: pointer; }
.su-btn:hover { background:
 #e6c458; }
.su-divider { display: flex; align-items: center; gap: 12px; font-size: 13px; color: rgba(245,239,220,0.7); }
.su-divider::before, .su-divider::after { content: ""; flex: 1; height: 1px; background: rgba(212,175,55,0.25); }
.su-google { display: flex; align-items: center; justify-content: center; gap: 10px; padding: 11px; background: transparent; color: #f5efdc; border: 1px solid #d4af37; border-radius: 8px; font-size: 15px; cursor: pointer; }
.su-google:hover { background: rgba(212,175,55,0.12); }
.su-foot { margin: 0; text-align: center; font-size: 14px; }
.su-foot a { color: #d4af37; text-decoration: none; }
.su-foot a:hover { text-decoration: underline; }
@media (max-width: 600px) {
    .su-form { padding: 24px 18px; }
}
`;

const validatePassword = (password: string): string => {
    if (password.length < 6) return "Password must be at least 6 characters.";
    if (!/[A-Z]/.test(password)) return "Password must have an uppercase letter.";
    if (!/[a-z]/.test(password)) return "Password must have a lowercase letter.";
    return "";
};

const SignUpPage = () => {
    const [passwordError, setPasswordError] = useState("");

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData= new FormData(e.currentTarget)
         const user=Object.fromEntries(formData.entries()) as {name:string,email:string,photourl:string,password:string}
         console.log(user)

         const { data, error } = await authClient.signUp.email({
        ...user,
    })
    if(data){
        toast.success("Congratulation!!!",{
        duration:5000,
      })
      console.log(data)
      // here will be a toast for successing the signup session 
      redirect("/")
    }
       if(error){
      // here will be the error session 
       toast.error("Something Went Wrong!!")
      console.log(error)
    }


  



    };

    const handleGoogleLogin = () => {
        // TODO: Google authentication, then go to the home page
    };

    return (
        <div className="su-wrap">
            <style>{css}</style>

            <form className="su-form" onSubmit={handleSubmit}>
                <h1 className="su-title">Create your account</h1>

                <div className="su-field">
                    <label className="su-label" htmlFor="name" >Name</label>
                    <input className="su-input" id="name" name="name" type="text"  placeholder="Enter your name" required />
                </div>

                <div className="su-field">
                    <label className="su-label" htmlFor="email">Email</label>
                    <input className="su-input" id="email" name="email" type="email" placeholder="Enter your email" required />
                </div>

                <div className="su-field">
                    <label className="su-label" htmlFor="photoURL">Photo URL</label>
                    <input className="su-input" id="photoURL" name="photoURL" type="url" placeholder="https://example.com/photo.jpg" required />
                </div>

                <div className="su-field">
                    <label className="su-label" htmlFor="password">Password</label>
                    <input
                        className={`su-input ${passwordError ? "invalid" : ""}`}
                        id="password"
                        name="password"
                        type="password"
                        placeholder="Enter your password"
                        onChange={() => setPasswordError("")}
                        required
                    />
                    {passwordError && <p className="su-error">{passwordError}</p>}
                </div>

                <button className="su-btn" type="submit">Sign Up</button>

                <div className="su-divider">or</div>

                <button className="su-google" type="button" onClick={handleGoogleLogin}>
                    <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
                        <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.5l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z"/>
                        <path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.6 5.9c4.5-4.1 7-10.2 7-17.6z"/>
                        <path fill="#FBBC05" d="M10.5 28.7c-.5-1.5-.8-3-.8-4.7s.3-3.2.8-4.7l-7.9-6.1C1 16.4 0 20.100 0 24s1 7.600 2.600 10.800l7.900-6.100z"/>
                        <path fill="#34A853" d="M24 48c6.500 0 11.900-2.100 15.900-5.800l-7.600-5.900c-2.100 1.400-4.900 2.300-8.300 2.300-6.300 0-11.600-4.100-13.500-9.800l-7.900 6.100C6.500 42.600 14.600 48 24 48z"/>
                    </svg>
                    Continue with Google
                </button>

                <p className="su-foot">
                    Already have an account? <Link href="/signin">Sign In</Link>
                </p>
            </form>
        </div>
    );
};

export default SignUpPage;