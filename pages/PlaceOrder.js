import React, { useContext, useState } from "react";
import Layout from "@/components/Layout";
import CheckoutWizard from "@/components/CheckoutWizard";
import { StoreContext } from "@/context/store";
import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";
import { toast } from "react-toastify";
import { formatNumber, formatPaymentMethod, formatPrice } from "@/utils/format";

function PlaceOrder() {
    const { state } = useContext(StoreContext);
    const { cart } = state;
    const { cartItems = [], shippingData = {}, paymentMethod } = cart;
    const [isSubmitting, setIsSubmitting] = useState(false);
    const totalPrice = cartItems.reduce((total, item) => total + item.qty * Number(item.price), 0);

    const placeOrderHandler = async () => {
        setIsSubmitting(true);
        try {
            const response = await fetch("/api/orders", {
                method: "POST",
                body: JSON.stringify({ orderItems: cartItems, shippingData, paymentMethod, totalPrice }),
                headers: { "Content-Type": "application/json" },
            });
            if (!response.ok) throw new Error("ثبت سفارش ناموفق بود.");
            toast.success("سفارش شما با موفقیت ثبت شد.");
        } catch (error) {
            toast.error("ثبت سفارش انجام نشد. لطفاً اتصال و ورود به حساب را بررسی کنید.");
        } finally {
            setIsSubmitting(false);
        }
    };

    if (cartItems.length === 0) {
        return (
            <Layout title="مرور سفارش">
                <div className="rounded-2xl bg-white p-8 text-center shadow-sm">
                    <h1 className="text-2xl font-bold">سبد خرید خالی است</h1>
                    <Link href="/" className="mt-5 inline-flex rounded-xl bg-slate-800 px-5 py-3 text-white">رفتن به فروشگاه</Link>
                </div>
            </Layout>
        );
    }

    return (
        <Layout title="مرور سفارش">
            <CheckoutWizard activeStep={3} />
            <h1 className="mb-5 text-2xl font-extrabold">مرور و ثبت سفارش</h1>
            <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-3">
                <div className="space-y-5 lg:col-span-2">
                    <section className="rounded-2xl bg-white p-5 shadow-sm">
                        <div className="flex items-center justify-between gap-3">
                            <h2 className="text-lg font-bold">اطلاعات ارسال</h2>
                            <Link href="/shipping" className="text-sm font-medium text-amber-700 hover:underline">ویرایش</Link>
                        </div>
                        <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
                            <div className="rounded-xl bg-stone-50 p-3">
                                <dt className="text-stone-500">گیرنده</dt>
                                <dd className="mt-1 font-medium">{shippingData?.name || "—"}</dd>
                            </div>
                            <div className="rounded-xl bg-stone-50 p-3">
                                <dt className="text-stone-500">کد پستی</dt>
                                <dd className="mt-1 font-medium">{shippingData?.postalCode || "—"}</dd>
                            </div>
                            <div className="rounded-xl bg-stone-50 p-3 sm:col-span-2">
                                <dt className="text-stone-500">نشانی</dt>
                                <dd className="mt-1 font-medium">{shippingData?.address || "—"}</dd>
                            </div>
                            <div className="rounded-xl bg-stone-50 p-3 sm:col-span-2">
                                <dt className="text-stone-500">روش پرداخت</dt>
                                <dd className="mt-1 font-medium">{formatPaymentMethod(paymentMethod)}</dd>
                            </div>
                        </dl>
                    </section>
                    <section className="rounded-2xl bg-white p-5 shadow-sm">
                        <div className="flex items-center justify-between gap-3">
                            <h2 className="text-lg font-bold">کتاب‌های سفارش</h2>
                            <Link href="/cart" className="text-sm font-medium text-amber-700 hover:underline">ویرایش سبد</Link>
                        </div>
                        <div className="mt-4 divide-y divide-stone-100">
                            {cartItems.map((item) => (
                                <div key={item.slug} className="flex flex-wrap items-center gap-3 py-3">
                                    <Image src={item.image} alt={`جلد ${item.name}`} width={90} height={68} className="rounded-lg bg-stone-100 object-cover" />
                                    <div className="min-w-0 flex-1">
                                        <p className="font-bold">{item.name}</p>
                                        <p className="mt-1 text-sm text-stone-500">{formatNumber(item.qty)} عدد × {formatPrice(item.price)}</p>
                                    </div>
                                    <strong className="text-sm">{formatPrice(item.qty * Number(item.price))}</strong>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
                <aside className="rounded-2xl bg-white p-5 shadow-sm lg:sticky lg:top-5">
                    <h2 className="text-lg font-bold">خلاصه پرداخت</h2>
                    <div className="mt-4 flex justify-between border-b border-stone-100 pb-4 text-sm text-stone-600">
                        <span>تعداد کتاب‌ها</span>
                        <span>{formatNumber(cartItems.reduce((total, item) => total + item.qty, 0))}</span>
                    </div>
                    <div className="mt-4 flex items-center justify-between gap-3">
                        <span>مبلغ نهایی</span>
                        <strong className="text-lg">{formatPrice(totalPrice)}</strong>
                    </div>
                    <button
                        type="button"
                        onClick={placeOrderHandler}
                        disabled={isSubmitting}
                        className="mt-5 w-full rounded-xl bg-slate-800 px-4 py-3 font-bold text-white transition hover:bg-amber-700 disabled:cursor-wait disabled:opacity-60"
                    >
                        {isSubmitting ? "در حال ثبت سفارش…" : "تأیید و ثبت سفارش"}
                    </button>
                    <p className="mt-3 text-center text-xs leading-6 text-stone-500">با ثبت سفارش، اطلاعات خرید شما ذخیره می‌شود.</p>
                </aside>
            </div>
        </Layout>
    );
}

export default dynamic(() => Promise.resolve(PlaceOrder), { ssr: false });
