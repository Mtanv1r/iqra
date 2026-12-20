"use client";

import React, { useState } from "react";
import Modal from "./modal";

interface UpdateButtonProps {
    book: { _id: string; title: string };
}

const UpdateButton = ({ book }: UpdateButtonProps) => {
    const [open, setOpen] = useState(false);

    return (
        <>
            <button className="mb-btn mb-update" type="button" onClick={() => setOpen(true)}>
                Update
            </button>

            {open && <Modal book={book} onClose={() => setOpen(false)} />}
        </>
    );
};

export default UpdateButton;