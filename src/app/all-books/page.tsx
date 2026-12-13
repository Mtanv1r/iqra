import React from 'react';
import OneBook from '../components/card/oneBook';

interface elm {
    
author: string
category: string
description: string
title:string
userEmail: string
userName:string
_id: string
}



const page = async () => {

    const res= await fetch("http://localhost:9999/all-books")
    const data= await res.json()
    console.log(data)
    // data is coming 


    return (
        <div>
           {
            data.map((elm:elm,idx:string)=>{
                <div className="grid grid-cols-3">
                    <OneBook key={idx} elm={elm}></OneBook> 
                </div>
                
            })
           }
        </div>
    );
};

export default page;