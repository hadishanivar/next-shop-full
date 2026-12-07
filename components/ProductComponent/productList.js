import React from "react";
import Link from "next/link";
import Image from "next/image";
import { formatPrice } from "@/utils/format";

function ProductList({ products = [], addToCart }) {
    return products.map((item) => (
        <article
            key={item.slug}
            className="group h-full overflow-hidden rounded-2xl border border-stone-100 bg-white p-3 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
        >
            <Link href={`/product/${item.slug}`} className="block">
                <Image
                    className="aspect-[4/3] w-full rounded-xl bg-stone-100 object-cover"
                    width={640}
                    height={480}
                    src={item.image}
                    alt={`جلد کتاب ${item.name}`}
                    priority={false}
                />
                <h2 className="mt-3 px-1 text-lg font-bold text-stone-800 transition group-hover:text-amber-700">
                    {item.name}
                </h2>
            </Link>
            <p className="mt-2 min-h-14 rounded-xl bg-stone-50 p-3 text-sm leading-7 text-stone-600">
                {item.description}
            </p>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                <strong className="text-sm font-bold text-stone-800">{formatPrice(item.price)}</strong>
                <button
                    type="button"
                    onClick={() => addToCart(item)}
                    className="rounded-xl bg-slate-800 px-4 py-2 text-sm text-white transition hover:bg-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
                >
                    افزودن به سبد
                </button>
            </div>
        </article>
    ));
}

export default ProductList;
