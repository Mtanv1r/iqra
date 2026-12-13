import React from 'react';

const page = async () => {

    const res= await fetch("http://localhost:9999/all-books")
    const data= await res.json()
    console.log(data)





    return (
        <div>
            this is all books section 
        </div>
    );
};

export default page;