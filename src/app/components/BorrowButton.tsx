"use client"

import React from 'react';
import { authClient } from '../lib/auth-client';
import { toast } from 'react-hot-toast';


interface BookData {
    _id: string;
    title: string;
    author: string;
    category: string;
    description: string;
    image?: string;
    userName: string;
    userEmail: string;
}


const BorrowButton = ({data }) => {

      const {data:session} = authClient.useSession()
    const user = session?.user;
    // console.log(data)
    // console.log(user)
    const handleBorrow = async ()=>{
        const info ={
            username:user?.name,
            email:user?.email,
            ...data,
        }

        // console.log(info)

        const res=await fetch('http://localhost:9999/borrow',{
            method:'POST',
            headers:{
                'Content-Type':'application/json'
            },
            body:JSON.stringify(data)
        })
        const borrowData = await res.json()

    }
    return (
        <div>
               <button className="bd-btn" type="button" onClick={handleBorrow}>
                        Borrow This Book
                    </button>
        </div>
    );
};

export default BorrowButton;