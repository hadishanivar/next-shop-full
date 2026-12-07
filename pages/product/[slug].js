import React, { useContext, useState } from "react";
import { useRouter } from "next/router";
import Link from "next/link";
import Layout from "@/components/Layout";
import Image from "next/image";
import { StoreContext } from "@/context/store";
import { addToCartAction } from "@/context/actions/addToCartAction";
import db from "@/utils/db";
import Product from "@/models/product";
import demoProducts from "@/data/products";
import { toast } from "react-toastify";
import { formatNumber, formatPrice } from "@/utils/format";
import { localizeSeedProduct } from "@/utils/localizeProduct";

function ProductPage({ product }) {
    const [stockMessage, setStockMessage] = useState("");
    const { state, dispatch } = useContext(StoreContext);
    const router = useRouter();

    if (!product) {
        return (
            <Layout title="کتاب پیدا نشد">
                <div className="rounded-2xl bg-white p-8 text-center shadow-sm">
                    <h1 className="text-2xl font-bold">این کتاب پیدا نشد</h1>
                    <p className="mt-2 text-stone-600">ممکن است نشانی صفحه تغییر کرده باشد.</p>
                    <Link href="/" className="mt-5 inline-flex rounded-xl bg-slate-800 px-5 py-3 text-white">
                        بازگشت به فروشگاه
                    </Link>
                </div>
            </Layout>
        );
    }

    const addToCartHandler = () => {
        const existingItem = state.cart.cartItems?.find((item) => item.slug === product.slug);
        const qty = existingItem ? existingItem.qty + 1 : 1;

        if (qty > product.count) {
            setStockMessage("تعداد درخواستی بیشتر از موجودی فعلی است.");
            return;
        }

        setStockMessage("");
        addToCartAction({ ...product, qty }, dispatch);
        toast.success("کتاب به سبد خرید اضافه شد.");
        router.push("/cart");
    };

    return (
        <Layout title={product.name}>
            <div className="mb-4 text-sm text-stone-500">
                <Link href="/" className="hover:text-amber-700">فروشگاه</Link>
                <span className="mx-2" aria-hidden="true">/</span>
                <span>{product.name}</span>
            </div>
            <section className="grid grid-cols-1 gap-6 rounded-2xl bg-white p-4 shadow-sm md:grid-cols-2 md:gap-10 md:p-8">
                <div className="overflow-hidden rounded-2xl bg-stone-100">
                    <Image
                        className="h-auto w-full object-cover"
                        width={960}
                        height={720}
                        src={product.image}
                        alt={`جلد کتاب ${product.name}`}
                        priority
                    />
                </div>
                <div className="flex flex-col justify-center">
                    <span className="w-fit rounded-full bg-amber-50 px-3 py-1 text-sm font-medium text-amber-800">
                        {product.category || "کتاب برنامه‌نویسی"}
                    </span>
                    <h1 className="mt-4 text-2xl font-extrabold leading-relaxed text-stone-900 sm:text-3xl">
                        {product.name}
                    </h1>
                    <p className="mt-3 leading-8 text-stone-600">{product.description}</p>
                    <dl className="mt-6 divide-y divide-stone-100 rounded-xl bg-stone-50 px-4">
                        <div className="flex justify-between gap-4 py-3">
                            <dt className="text-stone-500">موجودی</dt>
                            <dd className="font-medium">{formatNumber(product.count)} جلد</dd>
                        </div>
                        <div className="flex justify-between gap-4 py-3">
                            <dt className="text-stone-500">قیمت</dt>
                            <dd className="text-lg font-bold text-stone-900">{formatPrice(product.price)}</dd>
                        </div>
                    </dl>
                    <button
                        type="button"
                        onClick={addToCartHandler}
                        disabled={Number(product.count) < 1}
                        className="mt-6 w-full rounded-xl bg-slate-800 px-5 py-3 font-bold text-white transition hover:bg-amber-700 disabled:cursor-not-allowed disabled:bg-stone-400"
                    >
                        {Number(product.count) > 0 ? "افزودن به سبد خرید" : "ناموجود"}
                    </button>
                    {stockMessage && <p className="mt-2 text-sm text-red-600" role="alert">{stockMessage}</p>}
                </div>
            </section>
        </Layout>
    );
}

export default ProductPage;

export const getServerSideProps = async (context) => {
    const { slug } = context.params;
    let product = null;

    try {
        await db.connect();
        const record = await Product.findOne({ slug }).lean();
        product = record
            ? localizeSeedProduct(db.convertToObject(record))
            : null;
    } catch (error) {
        if (process.env.NODE_ENV === "production") {
            throw error;
        }
        console.warn("MongoDB is unavailable; checking the demo product catalog.");
    }

    if (!product && process.env.NODE_ENV !== "production") {
        const demoProduct = demoProducts.find((item) => item.slug === slug);
        product = demoProduct ? { ...demoProduct, _id: `demo-${demoProduct.slug}` } : null;
    }

    return { props: { product } };
};
