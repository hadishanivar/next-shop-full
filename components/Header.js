import React, { useContext, useEffect, useState } from "react";
import Link from "next/link";
import { StoreContext } from "@/context/store";
import { signOut, useSession } from "next-auth/react";
import { Menu } from "@headlessui/react";
import DropDown from "@/components/dropDown";
import { formatNumber } from "@/utils/format";

function Header() {
    const { state } = useContext(StoreContext);
    const { cart } = state;
    const { status, data: session } = useSession();
    const [cartItemsCount, setCartItemsCount] = useState(0);

    useEffect(() => {
        setCartItemsCount(
            cart?.cartItems?.reduce((total, item) => total + (item?.qty || 0), 0) || 0
        );
    }, [cart?.cartItems]);

    const logoutHandler = () => {
        signOut({ callbackUrl: "/login" });
    };

    return (
        <header className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-3 rounded-b-2xl bg-white px-5 py-4 shadow-sm">
            <Link href="/" className="text-xl font-extrabold text-slate-800">
                فروشگاه <span className="text-amber-600">کتاب</span>
            </Link>
            <nav aria-label="منوی اصلی" className="flex items-center gap-5 text-sm font-medium sm:text-base">
                <Link className="transition hover:text-amber-700" href="/cart">
                    سبد خرید
                    {cartItemsCount > 0 && (
                        <span className="mr-1 inline-flex min-w-6 items-center justify-center rounded-full bg-amber-500 px-1.5 py-0.5 text-xs text-white">
                            {formatNumber(cartItemsCount)}
                        </span>
                    )}
                </Link>
                {status === "loading" ? (
                    <span className="text-stone-500">در حال بارگذاری…</span>
                ) : session?.user ? (
                    <Menu as="div" className="relative inline-block">
                        <Menu.Button className="rounded-lg px-2 py-1 text-slate-700 transition hover:bg-stone-100">
                            {session.user.name || "حساب کاربری"} <span aria-hidden="true">⌄</span>
                        </Menu.Button>
                        <Menu.Items className="absolute left-0 z-20 mt-2 w-48 origin-top-left rounded-xl border border-stone-100 bg-white p-2 shadow-lg focus:outline-none">
                            <DropDown className="flex rounded-lg p-2 hover:bg-amber-50" href="/profile">
                                پروفایل
                            </DropDown>
                            <DropDown className="flex w-full rounded-lg p-2 text-right hover:bg-amber-50" href="#" onClick={logoutHandler}>
                                خروج از حساب
                            </DropDown>
                        </Menu.Items>
                    </Menu>
                ) : (
                    <Link className="rounded-lg bg-slate-800 px-4 py-2 text-white transition hover:bg-slate-700" href="/login">
                        ورود
                    </Link>
                )}
            </nav>
        </header>
    );
}

export default Header;
