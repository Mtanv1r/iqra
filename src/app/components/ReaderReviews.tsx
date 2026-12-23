"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const reviews = [
    { name: "Ayesha Rahman", role: "Student", rating: 5, text: "Iqra made it so easy to find books I love. I read a little every night now." },
    { name: "Mahmud Hasan", role: "Teacher", rating: 5, text: "A clean and calm place to share books with my students. Adding a book takes less than a minute." },
    { name: "Fatima Noor", role: "Book lover", rating: 4, text: "The collection grows every week and borrowing is simple. My favorite reading app for history books." },
    { name: "Imran Ali", role: "Engineer", rating: 5, text: "Beautiful design and very easy to use. I found great science books here that I couldn't find elsewhere." },
    { name: "Sumaiya Akter", role: "Parent", rating: 5, text: "My kids enjoy the children's books. It's a great way to build a reading habit at home." },
];

const css = `
.rv-section { max-width: 1200px; margin: 0 auto; padding: 40px 16px; }
.rv-heading { margin: 0; text-align: center; font-size: 30px; color: #d4af37; }
.rv-sub { margin: 8px 0 28px; text-align: center; font-size: 15px; color: #f5efdc; opacity: 0.85; }
.rv-section .swiper { padding-bottom: 44px; }
.rv-section .swiper-slide { height: auto; }
.rv-card { display: flex; flex-direction: column; gap: 14px; height: 100%; box-sizing: border-box; padding: 24px 20px; background: linear-gradient(135deg, rgba(255,255,255,0.09), rgba(212,175,55,0.05) 60%, rgba(15,76,58,0.3)); border: 1px solid rgba(212,175,55,0.35); border-radius: 16px; backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); color: #f5efdc; }
.rv-stars { font-size: 18px; letter-spacing: 2px; color: #d4af37; }
.rv-stars .off { color: rgba(212,175,55,0.3); }
.rv-text { margin: 0; flex: 1; font-size: 14px; line-height: 1.8; opacity: 0.9; }
.rv-user { display: flex; align-items: center; gap: 12px; padding-top: 14px; border-top: 1px solid rgba(212,175,55,0.25); }
.rv-avatar { display: flex; align-items: center; justify-content: center; width: 42px; height: 42px; flex-shrink: 0; border-radius: 50%; border: 1px solid #d4af37; background: rgba(212,175,55,0.12); color: #d4af37; font-weight: 700; }
.rv-name { margin: 0; font-size: 15px; font-weight: 600; color: #d4af37; }
.rv-role { margin: 2px 0 0; font-size: 12px; opacity: 0.75; }
.rv-section .swiper-pagination-bullet { background: #f5efdc; opacity: 0.4; }
.rv-section .swiper-pagination-bullet-active { background: #d4af37; opacity: 1; }
`;

const ReaderReviews = () => {
    return (
        <section className="rv-section">
            <style>{css}</style>

            <h2 className="rv-heading">What Our Readers Say</h2>
            <p className="rv-sub">Kind words from the Iqra community</p>

            <Swiper
                modules={[Autoplay, Pagination]}
                spaceBetween={20}
                slidesPerView={1}
                loop
                autoplay={{ delay: 3500, disableOnInteraction: false }}
                pagination={{ clickable: true }}
                breakpoints={{
                    640: { slidesPerView: 2 },
                    1024: { slidesPerView: 3 },
                }}
            >
                {reviews.map((r) => (
                    <SwiperSlide key={r.name}>
                        <div className="rv-card">
                            <div className="rv-stars" aria-label={`${r.rating} out of 5 stars`}>
                                {"★".repeat(r.rating)}
                                <span className="off">{"★".repeat(5 - r.rating)}</span>
                            </div>

                            <p className="rv-text">{r.text}</p>

                            <div className="rv-user">
                                <div className="rv-avatar">{r.name.charAt(0)}</div>
                                <div>
                                    <p className="rv-name">{r.name}</p>
                                    <p className="rv-role">{r.role}</p>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </section>
    );
};

export default ReaderReviews;