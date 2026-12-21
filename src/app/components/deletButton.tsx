"use client"

import { redirect } from 'next/navigation';
import React from 'react';
import { toast } from 'react-hot-toast';

const deletButton = async ({id}:{id:string}) => {

    const handleDelete = async ()=>{
        const res=await fetch(`http://localhost:9999/my-books/${id}`,{
            method:"DELETE"
        })
    const data = await res.json()
    console.log(data)
    // if(data.deletCount)
    if(data.deletedCount>0){
        toast.success("successfully deleted!!")
    }
    redirect('/my-books')

    }

 
  
    return (
        <div>
            <button className='mb-btn mb-delete' type='button' onClick={handleDelete} >
                delete 
            </button>
        </div>
    );
};

export default deletButton;