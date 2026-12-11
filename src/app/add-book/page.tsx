"use client";

import React, { useState } from "react";
import toast from "react-hot-toast";
// import { Toaster } from "react-hot-toast";

const categories = ["Fiction", "Science", "History", "Kids", "Others"];

// TODO: replace with the logged in user when you add authentication
const user = { name: "User Name", email: "user@example.com" };

export interface BookFormData {
    title: string;
    author: string;
    category: string;
    description: string;
    userName: string;
    userEmail: string;
}



const css = `
.ab-wrap { display: flex; justify-content: center; padding: 24px 16px; }
.ab-form { width: 100%; max-width: 640px; display: flex; flex-direction: column; gap: 18px; padding: 32px 28px; background: rgba(255,255,255,0.06); border: 1px solid rgba(212,175,55,0.35); border-radius: 16px; backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); color: #f5efdc; }
.ab-title { margin: 0; text-align: center; font-size: 28px; color: #d4af37; }
.ab-row { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; }
.ab-field { display: flex; flex-direction: column; gap: 6px; }
.ab-label { font-size: 14px; color: #d4af37; }
.ab-input { width: 100%; box-sizing: border-box; padding: 10px 12px; background: rgba(255,255,255,0.08); border: 1px solid rgba(212,175,55,0.35); border-radius: 8px; color: #f5efdc; font-size: 15px; font-family: inherit; }
.ab-input::placeholder { color: rgba(245,239,220,0.5); }
.ab-input:focus { outline: none; border-color: #d4af37; box-shadow: 0 0 0 2px rgba(212,175,55,0.25); }
.ab-input:read-only { opacity: 0.7; cursor: not-allowed; }
select.ab-input option { background: #06251f; color: #f5efdc; }
textarea.ab-input { resize: vertical; min-height: 110px; }
.ab-file::file-selector-button { margin-right: 12px; padding: 6px 12px; background: #d4af37; color: #06251f; border: 0; border-radius: 6px; cursor: pointer; }
.ab-preview { max-width: 160px; max-height: 200px; object-fit: cover; border: 1px solid #d4af37; border-radius: 8px; }
.ab-btn { padding: 12px; background: #d4af37; color: #06251f; border: 0; border-radius: 8px; font-size: 16px; font-weight: 600; cursor: pointer; }
.ab-btn:hover { background: #e6c458; }
.ab-btn:disabled { opacity: 0.6; cursor: not-allowed; }
@media (max-width: 600px) {
    .ab-row { grid-template-columns: 1fr; }
    .ab-form { padding: 24px 18px; }
}
`;

const AddBookPage = () => {
    const [preview, setPreview] = useState<string | null>(null);
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [uploading, setUploading] = useState(false);
    const [error, setError] = useState("");

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] ?? null;
        setImageFile(file);
        setPreview(file ? URL.createObjectURL(file) : null);
    };

    // Uploads the image to imgbb and returns its URL
    const uploadImage = async (file: File): Promise<string> => {
        const formData = new FormData();
        formData.append("image", file);

        const res = await fetch(
            `https://api.imgbb.com/1/upload?key=${process.env.NEXT_PUBLIC_IMGBB_KEY}`,
            { method: "POST", body: formData }
        );
        const data = await res.json();

        if (!data.success) throw new Error("Image upload failed");
        return data.data.url as string;
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError("");


        const formData= new FormData(e.currentTarget)
        // const data=Object.fromEntries(formData.entries()) 
          const data: BookFormData = {
        title: formData.get("title") as string,
        author: formData.get("author") as string,
        category: formData.get("category") as string,
        description: formData.get("description") as string,
        userName: formData.get("userName") as string,
        userEmail: formData.get("userEmail") as string,
    };



    // http://localhost:3000/add-book
    const res= await fetch(" http://localhost:9999/add-book",{
        method:"post",
        headers:{'Content-Type':'application/json',},
        body:JSON.stringify(data)
    })
    const value=await res.json()

    console.log(value)


    if (value.insertedId) {
    toast.success("Book added successfully");
    // optional: clear the form and the preview
    // formElement.reset();
    setPreview(null);
    setImageFile(null);
} else {
    toast.error("Failed to add book");
}




    // user data 
        // console.log(data)









        if (!imageFile) {
            setError("Please choose a book image.");
            return;
        }

        try {
            setUploading(true);
            const imageUrl = await uploadImage(imageFile);

            // imageUrl is what you save in MongoDB
            console.log("Image URL:", imageUrl);

            // TODO: send title, author, category, description, user name/email and imageUrl to your Express backend
        } catch {
            setError("Image upload failed. Try again.");
        } finally {
            setUploading(false);
        }
    };

    return (
        <div className="ab-wrap">
            <style>{css}</style>

            <form className="ab-form" onSubmit={handleSubmit}>
                <h1 className="ab-title">Add a Book</h1>

                <div className="ab-field">
                    <label className="ab-label" htmlFor="title">Book Title</label>
                    <input className="ab-input" id="title" name="title" type="text" placeholder="Enter book title" required />
                </div>

                <div className="ab-row">
                    <div className="ab-field">
                        <label className="ab-label" htmlFor="author">Author Name</label>
                        <input className="ab-input" id="author" name="author" type="text" placeholder="Enter author name" required />
                    </div>

                    <div className="ab-field">
                        <label className="ab-label" htmlFor="category">Category</label>
                        <select className="ab-input" id="category" name="category" defaultValue="" required>
                            <option value="" disabled>Select category</option>
                            {categories.map((c) => (
                                <option key={c} value={c}>{c}</option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="ab-field">
                    <label className="ab-label" htmlFor="image">Book Image</label>
                    <input className="ab-input ab-file" id="image" name="image" type="file" accept="image/*" onChange={handleImageChange} />
                    {preview && <img className="ab-preview" src={preview} alt="Book cover preview" />}
                </div>

                <div className="ab-field">
                    <label className="ab-label" htmlFor="description">Short Description</label>
                    <textarea className="ab-input" id="description" name="description" placeholder="Write a short description" required />
                </div>

                <div className="ab-row">
                    <div className="ab-field">
                        <label className="ab-label" htmlFor="userName">User Name</label>
                        <input className="ab-input" id="userName" name="userName" type="text" value={user.name} readOnly />
                    </div>

                    <div className="ab-field">
                        <label className="ab-label" htmlFor="userEmail">User Email</label>
                        <input className="ab-input" id="userEmail" name="userEmail" type="email" value={user.email} readOnly />
                    </div>
                </div>

                {error && <p style={{ margin: 0, color: "#ff8a80", fontSize: 14 }}>{error}</p>}

                <button className="ab-btn" type="submit" disabled={uploading}>
                    {uploading ? "Uploading..." : "Add Book"}
                </button>
            </form>
        </div>
    );
};

export default AddBookPage;