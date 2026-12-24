"use client"

import React from 'react';
import { authClient } from '../lib/auth-client';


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
    const handleBorrow =()=>{
        const info ={
            username:user?.name,
            email:user?.email,
            ...data,
        }
    }
    return (
        <div>
               <button className="bd-btn" type="button">
                        Borrow This Book
                    </button>
        </div>
    );
};

export default BorrowButton;