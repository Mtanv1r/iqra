import React from 'react';
import OneBook, { BookData } from "@/app/components/card/oneBook"; 
import Link from 'next/link';
const css = `
.ab-page { max-width: 1200px; margin: 0 auto; padding: 24px 16px; }
.ab-heading { margin: 0 0 24px; text-align: center; font-size: 30px; color: #d4af37; }
.ab-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
.ab-empty { text-align: center; color: #f5efdc; }
.ab-more { display: flex; justify-content: center; margin-top: 28px; }
.ab-more-btn { padding: 11px 28px; background: #d4af37; color: #06251f; border-radius: 8px; font-size: 15px; font-weight: 600; text-decoration: none; transition: background 0.2s; }
.ab-more-btn:hover { background: #e6c458; }
@media (min-width: 1024px) {
    .ab-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px; }
}
`;

const homeBooks = async () => {

     const res = await fetch("http://localhost:9999/all-books", { cache: "no-store" });
     const data: BookData[]  = await res.json()
    //  console.log(data)
    return (
       <div className="ab-page">
            <style>{css}</style>

            <h1 className="ab-heading">New Books</h1>

            {data.length === 0 ? (
                <p className="ab-empty">No books added yet.</p>
            ) : (
                <div className="ab-grid">
                    {data.map((elm) => (
                        <OneBook key={elm._id} elm={elm} />
                    )).reverse().slice(0,6)}
                    
                </div>
            )}
            <div className="ab-more">
    <Link href="/all-books" className="ab-more-btn">See all books</Link>
</div>
        </div>
    );
};

export default homeBooks;