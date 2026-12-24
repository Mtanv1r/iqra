import BorrowButton from "@/app/components/BorrowButton";
import React from "react";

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

const css = `
.bd-page { max-width: 1000px; margin: 0 auto; padding: 24px 16px; }
.bd-card { display: grid; grid-template-columns: 1fr 1.2fr; gap: 32px; padding: 28px; background: linear-gradient(135deg, rgba(255,255,255,0.10), rgba(212,175,55,0.06) 55%, rgba(15,76,58,0.35)); border: 1px solid rgba(212,175,55,0.4); border-radius: 20px; backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); color: #f5efdc; }
.bd-cover { width: 100%; aspect-ratio: 3 / 4; object-fit: cover; border: 1px solid #d4af37; border-radius: 14px; background: rgba(15,76,58,0.6); }
.bd-nocover { display: flex; align-items: center; justify-content: center; font-size: 14px; color: rgba(245,239,220,0.6); }
.bd-info { display: flex; flex-direction: column; gap: 14px; }
.bd-category { align-self: flex-start; padding: 3px 14px; font-size: 13px; color: #d4af37; border: 1px solid rgba(212,175,55,0.5); border-radius: 999px; background: rgba(212,175,55,0.08); }
.bd-title { margin: 0; font-size: 34px; line-height: 1.2; color: #d4af37; }
.bd-author { margin: 0; font-size: 17px; opacity: 0.9; }
.bd-line { height: 1px; border: 0; background: linear-gradient(90deg, rgba(212,175,55,0.6), transparent); margin: 2px 0; }
.bd-label { margin: 0 0 4px; font-size: 13px; color: #d4af37; }
.bd-desc { margin: 0; font-size: 15px; line-height: 1.8; opacity: 0.9; }
.bd-added { margin: 0; font-size: 14px; opacity: 0.85; }
.bd-btn { margin-top: auto; padding: 14px; border: 0; border-radius: 10px; background: linear-gradient(135deg, #f0d77a, #d4af37 50%, #b8902a); color: #06251f; font-size: 16px; font-weight: 700; cursor: pointer; transition: transform 0.2s, filter 0.2s; }
.bd-btn:hover { transform: translateY(-2px); filter: brightness(1.08); }
@media (max-width: 768px) {
    .bd-card { grid-template-columns: 1fr; padding: 18px; gap: 20px; }
    .bd-cover { max-height: 360px; }
    .bd-title { font-size: 26px; }
}
`;

const Page = async ({ params }: { params: Promise<{ id: string }> }) => {
    const { id } = await params;

    const res = await fetch(`http://localhost:9999/all-books/${id}`, { cache: "no-store" });
    const data: BookData = await res.json();

    return (
        <div className="bd-page">
            <style>{css}</style>

            <div className="bd-card">
                {data.image ? (
                    <img className="bd-cover" src={data.image} alt={data.title} />
                ) : (
                    <div className="bd-cover bd-nocover">No image</div>
                )}

                <div className="bd-info">
                    <span className="bd-category">{data.category}</span>
                    <h1 className="bd-title">{data.title}</h1>
                    <p className="bd-author">by {data.author}</p>

                    <hr className="bd-line" />

                    <div>
                        <p className="bd-label">Description</p>
                        <p className="bd-desc">{data.description}</p>
                    </div>

                    <p className="bd-added">Added by {data.userName}</p>

                    {/* <button className="bd-btn" type="button">
                        Borrow This Book
                    </button> */}
                    <BorrowButton data={data}></BorrowButton>
                </div>
            </div>
        </div>
    );
};

export default Page;