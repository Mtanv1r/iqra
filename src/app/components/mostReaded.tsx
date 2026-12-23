import React from "react";

const categories = [
    {
        rank: "01",
        name: "History",
        text: "Stories of the past, civilizations and the lessons they leave for us.",
        icon: (
            <>
                <path d="M6 2h12M6 22h12" />
                <path d="M7 2v4a5 5 0 0 0 2 4l3 2-3 2a5 5 0 0 0-2 4v4" />
                <path d="M17 2v4a5 5 0 0 1-2 4l-3 2 3 2a5 5 0 0 1 2 4v4" />
            </>
        ),
    },
    {
        rank: "02",
        name: "Science",
        text: "Explore nature, the universe and the ideas that explain how things work.",
        icon: (
            <>
                <path d="M9 2h6" />
                <path d="M10 2v6L4.5 18a2 2 0 0 0 1.8 3h11.4a2 2 0 0 0 1.8-3L14 8V2" />
                <path d="M7.5 15h9" />
            </>
        ),
    },
    {
        rank: "03",
        name: "Others",
        text: "Many more kinds of books to read, learn from and enjoy.",
        icon: (
            <>
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
            </>
        ),
    },
];

const css = `
.mr-section { max-width: 1200px; margin: 0 auto; padding: 40px 16px; }
.mr-heading { margin: 0; text-align: center; font-size: 30px; color: #d4af37; }
.mr-sub { margin: 8px 0 28px; text-align: center; font-size: 15px; color: #f5efdc; opacity: 0.85; }
.mr-grid { display: grid; grid-template-columns: 1fr; gap: 16px; }
.mr-card { position: relative; padding: 28px 22px; text-align: center; background: linear-gradient(135deg, rgba(255,255,255,0.09), rgba(212,175,55,0.05) 60%, rgba(15,76,58,0.3)); border: 1px solid rgba(212,175,55,0.35); border-radius: 16px; backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); color: #f5efdc; transition: transform 0.2s, border-color 0.2s; }
.mr-card:hover { transform: translateY(-4px); border-color: #d4af37; }
.mr-rank { position: absolute; top: 12px; right: 16px; font-size: 14px; font-weight: 600; color: rgba(212,175,55,0.7); }
.mr-icon { display: inline-flex; align-items: center; justify-content: center; width: 64px; height: 64px; margin-bottom: 14px; color: #d4af37; background: rgba(212,175,55,0.1); border: 1px solid rgba(212,175,55,0.5); border-radius: 50%; }
.mr-name { margin: 0 0 8px; font-size: 22px; color: #d4af37; }
.mr-text { margin: 0; font-size: 14px; line-height: 1.7; opacity: 0.85; }
@media (min-width: 768px) {
    .mr-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px; }
}
`;

const MostReaded = () => {
    return (
        <section className="mr-section">
            <style>{css}</style>

            <h2 className="mr-heading">Most Read Categories</h2>
            <p className="mr-sub">The topics our readers love the most</p>

            <div className="mr-grid">
                {categories.map((cat) => (
                    <div className="mr-card" key={cat.name}>
                        <span className="mr-rank">{cat.rank}</span>

                        <div className="mr-icon">
                            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                {cat.icon}
                            </svg>
                        </div>

                        <h3 className="mr-name">{cat.name}</h3>
                        <p className="mr-text">{cat.text}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default MostReaded;