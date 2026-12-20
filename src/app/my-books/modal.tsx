"use client";

import React from "react";

interface ModalProps {
    book: { _id: string; title: string };
    onClose: () => void;
}

const Modal = ({ book, onClose }: ModalProps) => {
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        // TODO: update functionality will go here
    };

    return (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100 }}>
            <form onSubmit={handleSubmit} style={{ background: "#06251f", color: "#f5efdc", padding: 24, borderRadius: 12, border: "1px solid #d4af37" }}>
                <h2>Update: {book.title}</h2>
                <button type="submit">Save</button>
                <button type="button" onClick={onClose}>Close</button>
            </form>
        </div>
    );
};

export default Modal;