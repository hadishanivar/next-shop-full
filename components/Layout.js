import React from "react";
import Head from "next/head";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.min.css";

function Layout({ title, children }) {
    const pageTitle = typeof title === "string" && title ? title : "فروشگاه آنلاین";

    return (
        <>
            <Head>
                <title>{pageTitle === "فروشگاه آنلاین" ? pageTitle : `${pageTitle} | فروشگاه آنلاین`}</title>
                <meta name="description" content="فروشگاه آنلاین کتاب؛ ساده، سریع و فارسی." />
            </Head>
            <ToastContainer
                position="top-center"
                autoClose={3500}
                limit={4}
                hideProgressBar={false}
                newestOnTop
                closeOnClick
                rtl
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="colored"
            />
            <div className="flex min-h-screen flex-col">
                <Header />
                <main className="container mx-auto flex-1 w-full max-w-7xl px-4 py-5">
                    {children}
                </main>
                <Footer />
            </div>
        </>
    );
}

export default Layout;
