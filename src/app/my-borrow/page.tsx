import React from 'react';
import { auth } from '../lib/auth';
import { headers } from 'next/headers';

const page = async () => {

    const session = await auth.api.getSession({
        headers: await headers(),
    });

    const user = session?.user;

    
    return (
        <div>
            my borrow
        </div>
    );
};

export default page;