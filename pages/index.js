import Layout from "@/components/Layout";
import { toast } from "react-toastify";
import ProductList from "@/components/ProductComponent/productList";
import db from "@/utils/db";
import Product from "@/models/product";
import demoProducts from "@/data/products";
import { localizeSeedProduct } from "@/utils/localizeProduct";
import { useContext } from "react";
import { StoreContext } from "@/context/store";

export default function Home({ products }) {
    const { state, dispatch } = useContext(StoreContext);
    const { cart } = state;

    const addToCartHandler = (product) => {
        const existingItem = cart.cartItems.find((item) => item.slug === product.slug);
        const qty = existingItem ? existingItem.qty + 1 : 1;

        if (qty > product.count) {
            toast.warn("تعداد انتخاب‌شده بیشتر از موجودی فروشگاه است.");
            return;
        }

        dispatch({ type: "ADD_ITEMS", payload: { ...product, qty } });
        toast.success("کتاب به سبد خرید اضافه شد.");
    };

    return (
        <Layout title="فروشگاه آنلاین">
            <section aria-labelledby="catalog-title">
                <div className="mb-6 rounded-2xl bg-gradient-to-l from-slate-900 to-slate-700 px-6 py-8 text-white shadow-sm sm:px-10">
                    <p className="mb-2 text-sm font-medium text-amber-300">یک صفحه تازه، یک ایده تازه</p>
                    <h1 id="catalog-title" className="text-2xl font-extrabold sm:text-3xl">
                        کتاب بعدی‌ات را پیدا کن
                    </h1>
                    <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-200 sm:text-base">
                        مجموعه‌ای از کتاب‌های برنامه‌نویسی برای یادگیری، تمرین و ساختن پروژه‌های بهتر.
                    </p>
                </div>
                <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
                    <div>
                        <h2 className="text-xl font-bold text-stone-800">کتاب‌های منتخب</h2>
                        <p className="mt-1 text-sm text-stone-500">انتخابی برای قدم بعدی مسیر یادگیری شما</p>
                    </div>
                    <span className="text-sm text-stone-500">{products.length} کتاب</span>
                </div>
                {products.length > 0 ? (
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        <ProductList addToCart={addToCartHandler} products={products} />
                    </div>
                ) : (
                    <p className="rounded-xl bg-white p-6 text-center text-stone-600">
                        در حال حاضر کتابی برای نمایش وجود ندارد.
                    </p>
                )}
            </section>
        </Layout>
    );
}

export async function getServerSideProps() {
    try {
        await db.connect();
        const products = await Product.find().lean();

        if (products.length > 0) {
            return {
                props: {
                    products: products
                        .map(db.convertToObject)
                        .map(localizeSeedProduct),
                },
            };
        }

        if (process.env.NODE_ENV === "production") {
            return { props: { products: [] } };
        }
    } catch (error) {
        if (process.env.NODE_ENV === "production") {
            throw error;
        }
        console.warn("MongoDB is unavailable; showing the demo product catalog.");
    }

    const products = demoProducts.map((product, index) => ({
        ...product,
        _id: `demo-${index + 1}`,
    }));

    return { props: { products } };
}
