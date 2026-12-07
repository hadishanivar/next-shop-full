import Layout from "@/components/Layout";
import Link from "next/link";

export default function ServerErrorPage() {
    return (
        <Layout title="خطای سرور">
            <section className="mx-auto max-w-xl rounded-2xl bg-white p-8 text-center shadow-sm">
                <p className="text-sm font-bold tracking-widest text-red-700">خطای ۵۰۰</p>
                <h1 className="mt-3 text-2xl font-extrabold">در پردازش درخواست مشکلی پیش آمد</h1>
                <p className="mt-2 leading-7 text-stone-600">لطفاً چند لحظهٔ دیگر دوباره تلاش کنید.</p>
                <Link href="/" className="mt-6 inline-flex rounded-xl bg-slate-800 px-6 py-3 font-bold text-white transition hover:bg-amber-700">
                    بازگشت به فروشگاه
                </Link>
            </section>
        </Layout>
    );
}
