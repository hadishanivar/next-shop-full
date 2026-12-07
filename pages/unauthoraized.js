import Layout from "@/components/Layout";
import Link from "next/link";

function Unauthoraized() {
    return (
        <Layout title="دسترسی محدود">
            <section className="mx-auto max-w-xl rounded-2xl bg-white p-8 text-center shadow-sm">
                <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-amber-50 text-amber-700" aria-hidden="true">
                    <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="4" y="10" width="16" height="11" rx="2" />
                        <path d="M8 10V7a4 4 0 1 1 8 0v3" />
                        <path d="M12 14v3" />
                    </svg>
                </span>
                <h1 className="mt-4 text-2xl font-extrabold">برای دیدن این صفحه وارد شوید</h1>
                <p className="mt-2 leading-7 text-stone-600">این بخش فقط برای کاربران واردشده در دسترس است.</p>
                <Link href="/login" className="mt-6 inline-flex rounded-xl bg-slate-800 px-6 py-3 font-bold text-white hover:bg-amber-700">
                    ورود به حساب کاربری
                </Link>
            </section>
        </Layout>
    );
}

export default Unauthoraized;
