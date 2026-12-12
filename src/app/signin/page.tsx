"use client";

import React from "react";
import Link from "next/link";
import { authClient } from "../lib/auth-client";
import { toast } from "react-hot-toast";

const css = `
.si-wrap { display: flex; justify-content: center; padding: 24px 16px; }
.si-form { width: 100%; max-width: 460px; display: flex; flex-direction: column; gap: 18px; padding: 32px 28px; background: rgba(255,255,255,0.06); border: 1px solid rgba(212,175,55,0.35); border-radius: 16px; backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); color: #f5efdc; }
.si-title { margin: 0; text-align: center; font-size: 28px; color: #d4af37; }
.si-field { display: flex; flex-direction: column; gap: 6px; }
.si-label { font-size: 14px; color: #d4af37; }
.si-input { width: 100%; box-sizing: border-box; padding: 10px 12px; background: rgba(255,255,255,0.08); border: 1px solid rgba(212,175,55,0.35); border-radius: 8px; color: #f5efdc; font-size: 15px; font-family: inherit; }
.si-input::placeholder { color: rgba(245,239,220,0.5); }
.si-input:focus { outline: none; border-color: #d4af37; box-shadow: 0 0 0 2px rgba(212,175,55,0.25); }
.si-forgot { align-self: flex-end; margin-top: -6px; font-size: 13px; color: #d4af37; text-decoration: none; }
.si-forgot:hover { text-decoration: underline; }
.si-btn { padding: 12px; background: #d4af37; color: #06251f; border: 0; border-radius: 8px; font-size: 16px; font-weight: 600; cursor: pointer; }
.si-btn:hover { background: #e6c458; }
.si-divider { display: flex; align-items: center; gap: 12px; font-size: 13px; color: rgba(245,239,220,0.7); }
.si-divider::before, .si-divider::after { content: ""; flex: 1; height: 1px; background: rgba(212,175,55,0.25); }
.si-google { display: flex; align-items: center; justify-content: center; gap: 10px; padding: 11px; background: transparent; color: #f5efdc; border: 1px solid #d4af37; border-radius: 8px; font-size: 15px; cursor: pointer; }
.si-google:hover { background: rgba(212,175,55,0.12); }
.si-foot { margin: 0; text-align: center; font-size: 14px; }
.si-foot a { color: #d4af37; text-decoration: none; }
.si-foot a:hover { text-decoration: underline; }
@media (max-width: 600px) {
    .si-form { padding: 24px 18px; }
}
`;

const SignInPage = () => {
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        // TODO: log in the user, then go to the desired route / home page\
          const formData= new FormData(e.currentTarget)
         const user=Object.fromEntries(formData.entries()) as {name:string,email:string,photourl:string,password:string}
        //  console.log(user)s
          const { data, error } = await authClient.signIn.email({
       ...user,
        callbackURL: "/" 
    })

        if(data){
      toast.success("Assalamu alaykum",{
        duration:5000,
      })
      console.log(data)
      // here will be a toast for successing the signup session 
      // redirect("/")
    }
    if(error){
      // here will be the error session 
      // toast will be here 
      toast.error(error.message as string)
      console.log(error)
    }






    };

    const handleGoogleLogin = () => {
        // TODO: Google authentication, then go to the desired route / home page
    };

    return (
        <div className="si-wrap">
            <style>{css}</style>

            <form className="si-form" onSubmit={handleSubmit}>
                <h1 className="si-title">Welcome back</h1>

                <div className="si-field">
                    <label className="si-label" htmlFor="email">Email</label>
                    <input className="si-input" id="email" name="email" type="email" placeholder="Enter your email" required />
                </div>

                <div className="si-field">
                    <label className="si-label" htmlFor="password">Password</label>
                    <input className="si-input" id="password" name="password" type="password" placeholder="Enter your password" required />
                </div>

                <Link href="/forgot-password" className="si-forgot">Forget password?</Link>

                <button className="si-btn" type="submit">Login</button>

                <div className="si-divider">or</div>

                <button className="si-google" type="button" onClick={handleGoogleLogin}>
                    <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
                        <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.5l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z"/>
                        <path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.6 5.9c4.5-4.1 7-10.2 7-17.6z"/>
                        <path fill="#FBBC05" d="M10.5 28.7c-.5-1.5-.8-3-.8-4.7s.3-3.2.8-4.7l-7.9-6.1C1 16.4 0 20.1 0 24s1 7.6 2.6 10.8l7.9-6.1z"/>
                        <path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.6-5.9c-2.1 1.4-4.9 2.3-8.3 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z"/>
                    </svg>
                    Continue with Google
                </button>

                <p className="si-foot">
                    New to Iqra? <Link href="/signup">Create an account</Link>
                </p>
            </form>
        </div>
    );
};

export default SignInPage;