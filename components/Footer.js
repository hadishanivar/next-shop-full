import React from "react";

function Footer() {
    return (
        <footer className="mt-8 flex flex-wrap items-center justify-center gap-x-2 border-t border-stone-200 bg-white px-4 py-5 text-center text-sm text-stone-600">
            <span>ساخته‌شده با عشق به کتاب</span>
            <span aria-hidden="true">·</span>
            <span>تمامی حقوق محفوظ است © {new Date().getFullYear()}</span>
        </footer>
    );
}

export default Footer;
