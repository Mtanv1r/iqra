

import React from "react";
import { auth } from "@/app/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import UpdateButton from "@/app/my-books/updateButton";
import DeletButton from "../components/deletButton";

interface BookData {
    _id: string;
    title: string;
    author: string;
    category: string;
    image?: string;
}

const css = `
.mb-page { max-width: 900px; margin: 0 auto; padding: 24px 16px; }
.mb-heading { margin: 0 0 24px; text-align: center; font-size: 30px; color: #d4af37; }
.mb-list { display: flex; flex-direction: column; gap: 14px; }
.mb-row { display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 12px 16px; background: linear-gradient(135deg, rgba(255,255,255,0.09), rgba(212,175,55,0.05) 60%, rgba(15,76,58,0.3)); border: 1px solid rgba(212,175,55,0.35); border-radius: 14px; backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); color: #f5efdc; transition: border-color 0.2s; }
.mb-row:hover { border-color: #d4af37; }
.mb-left { display: flex; align-items: center; gap: 16px; min-width: 0; }
.mb-img { width: 64px; height: 84px; flex-shrink: 0; object-fit: cover; border: 1px solid #d4af37; border-radius: 8px; background: rgba(15,76,58,0.6); }
.mb-noimg { display: flex; align-items: center; justify-content: center; font-size: 11px; color: rgba(245,239,220,0.6); text-align: center; }
.mb-text { min-width: 0; }
.mb-title { margin: 0; font-size: 18px; color: #d4af37; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.mb-meta { margin: 4px 0 0; font-size: 13px; opacity: 0.8; }
.mb-actions { display: flex; gap: 10px; flex-shrink: 0; }
.mb-btn { padding: 9px 18px; border-radius: 8px; font-size: 14px; font-weight: 600; cursor: pointer; transition: background 0.2s, color 0.2s; }
.mb-update { background: linear-gradient(135deg, #f0d77a, #d4af37 55%, #b8902a); color: #06251f; border: 0; }
.mb-update:hover { filter: brightness(1.08); }
.mb-delete { background: transparent; color: #ff8a80; border: 1px solid rgba(255,138,128,0.6); }
.mb-delete:hover { background: #ff8a80; color: #06251f; }
.mb-empty { text-align: center; color: #f5efdc; }
@media (max-width: 600px) {
    .mb-row { padding: 10px 12px; gap: 10px; }
    .mb-left { gap: 12px; }
    .mb-img { width: 52px; height: 70px; }
    .mb-title { font-size: 15px; }
    .mb-actions { flex-direction: column; gap: 8px; }
    .mb-btn { padding: 7px 12px; font-size: 13px; }
}
`;

const Page = async () => {
    const session = await auth.api.getSession({
        headers: await headers(),
    });

    const user = session?.user;

    if (!user) {
        return (
           redirect("/signin")
        );
    }

    const res = await fetch(
        `http://localhost:9999/my-books/${encodeURIComponent(user.email)}`,
        { cache: "no-store" }
    );
    const data: BookData[] = await res.json();

    return (
        <div className="mb-page">
            <style>{css}</style>

            <h1 className="mb-heading">My Books</h1>

            {data.length === 0 ? (
                <p className="mb-empty">You haven&apos;t added any books yet.</p>
            ) : (
                <div className="mb-list">
                    {data.map((book) => (
                        <div className="mb-row" key={book._id}>
                            <div className="mb-left">
                                {book.image ? (
                                    <img className="mb-img" src={book.image} alt={book.title} />
                                ) : (
                                    <div className="mb-img mb-noimg">No image</div>
                                )}

                                <div className="mb-text">
                                    <h3 className="mb-title">{book.title}</h3>
                                    <p className="mb-meta">{book.author} · {book.category}</p>
                                </div>
                            </div>

                            <div className="mb-actions">
                                {/* <button className="mb-btn mb-update" type="button">Update</button> */}
                                <UpdateButton book={book} />
                                {/* <button className="mb-btn mb-delete" type="button">Delete</button> */}
                               <DeletButton ></DeletButton>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Page;