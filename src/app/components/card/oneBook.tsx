import React from "react";
import Link from "next/link";

export interface BookData {
    _id: string;
    title: string;
    author: string;
    category: string;
    description: string;
    image?: string;
    userName: string;
    userEmail: string;
}

const css = `
.ob-card { display: flex; flex-direction: column; height: 100%; padding: 12px; background: rgba(255,255,255,0.06); border: 1px solid rgba(212,175,55,0.35); border-radius: 16px; backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); color: #f5efdc; transition: transform 0.2s, border-color 0.2s; }
.ob-card:hover { transform: translateY(-4px); border-color: #d4af37; }
.ob-cover { width: 100%; aspect-ratio: 3/ 4; object-fit: cover; border: 1px solid #d4af37; border-radius: 10px 10px 10px 10px; background: rgba(15,76,58,0.6); }
.ob-nocover { display: flex; align-items: center; justify-content: center; font-size: 13px; color: rgba(245,239,220,0.6); }
.ob-body { display: flex; flex-direction: column; flex: 1; gap: 6px; padding-top: 12px; }
.ob-category { align-self: flex-start; padding: 2px 10px; font-size: 12px; color: #d4af37; border: 1px solid rgba(212,175,55,0.5); border-radius: 999px; }
.ob-title { margin: 0; font-size: 17px; color: #d4af37; line-height: 1.3; }
.ob-author { margin: 0; font-size: 13px; opacity: 0.85; }
.ob-desc { margin: 0; font-size: 13px; line-height: 1.5; opacity: 0.8; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
.ob-btn { margin-top: auto; padding: 9px; text-align: center; text-decoration: none; background: #d4af37; color: #06251f; border-radius: 8px; font-size: 14px; font-weight: 600; }
.ob-btn:hover { background: #e6c458; }
@media (max-width: 600px) {
    .ob-card { padding: 10px; }
    .ob-title { font-size: 15px; }
}
`;

const OneBook = ({ elm }: { elm: BookData }) => {


    return (
        <article className="ob-card">
            <style>{css}</style>

            {elm.image ? (
                <img className="ob-cover" src={elm.image} alt={elm.title} />
            ) : (
                <div className="ob-cover ob-nocover">No image</div>
            )}

            <div className="ob-body">
                <span className="ob-category">{elm.category}</span>
                <h3 className="ob-title">{elm.title}</h3>
                <p className="ob-author">by {elm.author}</p>
                <p className="ob-desc">{elm.description}</p>

                <Link href={`/all-books/${elm._id}`} className="ob-btn">
                    Details
                </Link>
            </div>
        </article>
    );
};

export default OneBook;