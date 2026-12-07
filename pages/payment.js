import React, { useContext, useState } from "react";
import Layout from "@/components/Layout";
import CheckoutWizard from "@/components/CheckoutWizard";
import Link from "next/link";
import { StoreContext } from "@/context/store";
import savePaymentMethodAction from "@/context/actions/savePaymentMethodAction";
import { toast } from "react-toastify";
import { useRouter } from "next/router";
import Cookie from "js-cookie";

const methods = [
    { value: "gateway", label: "پرداخت از طریق درگاه بانکی", detail: "پرداخت آنلاین و امن" },
    { value: "offline", label: "پرداخت هنگام تحویل", detail: "پرداخت پس از دریافت سفارش" },
];

function PaymentPage() {
    const { state, dispatch } = useContext(StoreContext);
    const { cart } = state;
    const { paymentMethod } = cart;
    const router = useRouter();
    const savedMethod = paymentMethod === "Gateway" ? "gateway" : paymentMethod === "Offline Payment" ? "offline" : paymentMethod;
    const [paymentSelected, setPaymentSelected] = useState(savedMethod || "");

    const submitHandler = (event) => {
        event.preventDefault();
        if (!paymentSelected) {
            toast.warn("لطفاً روش پرداخت را انتخاب کنید.");
            return;
        }

        savePaymentMethodAction(paymentSelected, dispatch);
        Cookie.set("cart", JSON.stringify({ ...cart, paymentMethod: paymentSelected }));
        router.push("/PlaceOrder");
    };

    return (
        <Layout title="روش پرداخت">
            <CheckoutWizard activeStep={2} />
            <form onSubmit={submitHandler} className="mx-auto max-w-2xl rounded-2xl bg-white p-5 shadow-sm sm:p-8">
                <h1 className="text-2xl font-extrabold">روش پرداخت را انتخاب کنید</h1>
                <p className="mt-2 text-sm text-stone-500">در مرحله بعد، سفارش خود را مرور و تأیید می‌کنید.</p>
                <fieldset className="mt-6 space-y-3">
                    <legend className="sr-only">روش پرداخت</legend>
                    {methods.map((method) => (
                        <label
                            className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition ${paymentSelected === method.value ? "border-amber-500 bg-amber-50" : "border-stone-200 hover:border-stone-300"}`}
                            key={method.value}
                        >
                            <input
                                checked={paymentSelected === method.value}
                                onChange={() => setPaymentSelected(method.value)}
                                type="radio"
                                name="paymentMethod"
                                value={method.value}
                                className="mt-1 h-4 w-4 accent-amber-600"
                            />
                            <span>
                                <span className="block font-bold">{method.label}</span>
                                <span className="mt-1 block text-sm text-stone-500">{method.detail}</span>
                            </span>
                        </label>
                    ))}
                </fieldset>
                <div className="mt-6 flex flex-wrap justify-between gap-3 border-t border-stone-100 pt-5">
                    <Link className="rounded-xl bg-stone-100 px-5 py-3 text-stone-700 transition hover:bg-stone-200" href="/shipping">
                        بازگشت به نشانی
                    </Link>
                    <button type="submit" className="rounded-xl bg-slate-800 px-6 py-3 font-bold text-white transition hover:bg-amber-700">
                        ادامه و مرور سفارش
                    </button>
                </div>
            </form>
        </Layout>
    );
}

export default PaymentPage;
