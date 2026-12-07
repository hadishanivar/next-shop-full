import Layout from "@/components/Layout";
import { deleteItemAction } from "@/context/actions/deleteItemAction";
import { StoreContext } from "@/context/store";
import Image from "next/image";
import React, { useContext } from "react";
import { useRouter } from "next/router";
import { toast } from "react-toastify";
import Link from "next/link";
import { useSession } from "next-auth/react";
import dynamic from "next/dynamic";
import { formatNumber, formatPrice } from "@/utils/format";

function CartPage() {
    const { state, dispatch } = useContext(StoreContext);
    const { cartItems = [] } = state.cart;
    const router = useRouter();
    const { status } = useSession();
    const totalPrice = cartItems.reduce((total, item) => total + item.qty * Number(item.price), 0);

    if (cartItems.length === 0) {
        return (
            <Layout title="سبد خرید">
                <section className="mx-auto flex max-w-2xl flex-col items-center rounded-2xl bg-white px-6 py-14 text-center shadow-sm">
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-amber-50 text-amber-700" aria-hidden="true">
                        <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M3 4h2l2.2 10.2a2 2 0 0 0 2 1.6h8.9a2 2 0 0 0 1.9-1.4L22 8H6" />
                            <circle cx="10" cy="20" r="1" />
                            <circle cx="18" cy="20" r="1" />
                        </svg>
                    </span>
                    <h1 className="mt-4 text-2xl font-extrabold">سبد خرید شما خالی است</h1>
                    <p className="mt-2 text-stone-500">برای شروع، یکی از کتاب‌های فروشگاه را انتخاب کنید.</p>
                    <Link className="mt-6 rounded-xl bg-slate-800 px-6 py-3 font-bold text-white transition hover:bg-amber-700" href="/">
                        بازگشت به فروشگاه
                    </Link>
                </section>
            </Layout>
        );
    }

    return (
        <Layout title="سبد خرید">
            <h1 className="mb-5 text-2xl font-extrabold">سبد خرید</h1>
            <section className="grid grid-cols-1 items-start gap-5 lg:grid-cols-3">
                <div className="space-y-4 lg:col-span-2">
                    {cartItems.map((item) => (
                        <article key={item.slug} className="flex flex-col gap-4 rounded-2xl bg-white p-4 shadow-sm sm:flex-row">
                            <Link href={`/product/${item.slug}`} className="shrink-0">
                                <Image
                                    src={item.image}
                                    width={180}
                                    height={135}
                                    className="h-32 w-full rounded-xl bg-stone-100 object-cover sm:w-44"
                                    alt={`جلد کتاب ${item.name}`}
                                />
                            </Link>
                            <div className="flex min-w-0 flex-1 flex-col justify-between gap-4">
                                <div className="flex items-start justify-between gap-3">
                                    <div>
                                        <h2 className="font-bold text-stone-900">{item.name}</h2>
                                        <p className="mt-2 text-sm leading-6 text-stone-500">{item.description}</p>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            deleteItemAction(item, dispatch);
                                            toast.info("کتاب از سبد خرید حذف شد.");
                                        }}
                                        className="shrink-0 rounded-lg px-3 py-1 text-sm text-red-600 transition hover:bg-red-50"
                                        aria-label={`حذف ${item.name} از سبد خرید`}
                                    >
                                        حذف
                                    </button>
                                </div>
                                <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
                                    <span className="text-stone-600">تعداد: <strong className="text-stone-900">{formatNumber(item.qty)}</strong></span>
                                    <span className="font-bold text-stone-900">{formatPrice(item.price)}</span>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
                <aside className="rounded-2xl bg-white p-5 shadow-sm lg:sticky lg:top-5">
                    <h2 className="text-lg font-bold">خلاصه سفارش</h2>
                    <div className="mt-4 flex justify-between border-b border-stone-100 pb-4 text-stone-600">
                        <span>تعداد کتاب‌ها</span>
                        <span>{formatNumber(cartItems.reduce((total, item) => total + item.qty, 0))}</span>
                    </div>
                    <div className="mt-4 flex items-center justify-between gap-3">
                        <span>مبلغ قابل پرداخت</span>
                        <strong className="text-lg">{formatPrice(totalPrice)}</strong>
                    </div>
                    <button
                        type="button"
                        onClick={() => status === "authenticated" ? router.push("/shipping") : router.push("/login?redirect=/shipping")}
                        className="mt-5 w-full rounded-xl bg-slate-800 px-4 py-3 font-bold text-white transition hover:bg-amber-700"
                    >
                        ادامه فرایند خرید
                    </button>
                    <Link href="/" className="mt-3 block text-center text-sm text-stone-500 hover:text-amber-700">
                        ادامه خرید کتاب
                    </Link>
                </aside>
            </section>
        </Layout>
    );
}

export default dynamic(() => Promise.resolve(CartPage), { ssr: false });
