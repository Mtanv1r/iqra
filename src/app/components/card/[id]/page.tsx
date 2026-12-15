import React from 'react';

const page = async ({params}) => {

    const {id} = await params
    
    const res = await fetch(`http://localhost:9999/card/${id}`)
    const data= await res.json()
    console.log(data)
    return (
        <div>
            <h1>this is details page</h1>
        </div>
    );
};

export default page;