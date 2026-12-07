import Layout from "@/components/Layout";
import Link from "next/link";

export default function NotFoundPage() {
    return (
        <Layout title="صفحه پیدا نشد">
            <section className="mx-auto max-w-xl rounded-2xl bg-white p-8 text-center shadow-sm">
                <p className="text-sm font-bold tracking-widest text-amber-700">خطای ۴۰۴</p>
                <h1 className="mt-3 text-2xl font-extrabold">صفحه‌ای که دنبالش هستید پیدا نشد</h1>
                <p className="mt-2 leading-7 text-stone-600">نشانی را بررسی کنید یا به صفحهٔ اصلی فروشگاه برگردید.</p>
                <Link href="/" className="mt-6 inline-flex rounded-xl bg-slate-800 px-6 py-3 font-bold text-white transition hover:bg-amber-700">
                    رفتن به فروشگاه
                </Link>
            </section>
        </Layout>
    );
}
