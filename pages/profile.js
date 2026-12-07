import Layout from "@/components/Layout";
import { useSession } from "next-auth/react";

function ProfilePage() {
    const { data: session } = useSession();
    const user = session?.user;

    return (
        <Layout title="پروفایل">
            <section className="mx-auto max-w-2xl rounded-2xl bg-white p-6 shadow-sm sm:p-8">
                <div className="flex items-center gap-4 border-b border-stone-100 pb-5">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-amber-100 text-2xl text-amber-800" aria-hidden="true">♙</span>
                    <div>
                        <h1 className="text-2xl font-extrabold">پروفایل کاربری</h1>
                        <p className="mt-1 text-sm text-stone-500">اطلاعات حساب شما</p>
                    </div>
                </div>
                <dl className="mt-5 space-y-3">
                    <div className="rounded-xl bg-stone-50 p-4">
                        <dt className="text-sm text-stone-500">نام</dt>
                        <dd className="mt-1 font-bold">{user?.name || "—"}</dd>
                    </div>
                    <div className="rounded-xl bg-stone-50 p-4">
                        <dt className="text-sm text-stone-500">ایمیل</dt>
                        <dd className="mt-1 font-bold" dir="ltr">{user?.email || "—"}</dd>
                    </div>
                </dl>
            </section>
        </Layout>
    );
}

ProfilePage.auth = true;
export default ProfilePage;
