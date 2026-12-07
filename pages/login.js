import Layout from "@/components/Layout";
import { Form, Formik } from "formik";
import { loginValidation } from "@/components/schema/validation";
import InputValidation from "@/components/inputs/inputValidation";
import { signIn, useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import { useRouter } from "next/router";

function Login() {
    const router = useRouter();
    const { redirect } = router.query;
    const { data: session } = useSession();
    const [loginError, setLoginError] = useState("");

    useEffect(() => {
        if (session?.user) router.push(typeof redirect === "string" ? redirect : "/");
    }, [session, router, redirect]);

    const initialValues = { email: "", password: "" };

    const onSubmit = async (values, actions) => {
        setLoginError("");
        try {
            const result = await signIn("credentials", {
                redirect: false,
                email: values.email,
                password: values.password,
            });
            if (result?.error) {
                setLoginError("ایمیل یا گذرواژه درست نیست. دوباره تلاش کنید.");
            } else if (result?.ok) {
                router.push(typeof redirect === "string" ? redirect : "/");
            }
        } catch (error) {
            setLoginError("ورود انجام نشد. اتصال پایگاه داده را بررسی کنید و دوباره تلاش کنید.");
        } finally {
            actions.setSubmitting(false);
        }
    };

    return (
        <Layout title="ورود">
            <section className="mx-auto flex max-w-md justify-center py-6">
                <Formik
                    initialValues={initialValues}
                    onSubmit={onSubmit}
                    validationSchema={loginValidation}
                >
                    {({ isSubmitting }) => (
                        <Form className="w-full rounded-2xl border border-stone-100 bg-white p-6 shadow-sm sm:p-8">
                            <div className="mb-6 text-center">
                                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-amber-50 text-2xl" aria-hidden="true">♙</span>
                                <h1 className="mt-3 text-2xl font-extrabold">ورود به حساب کاربری</h1>
                                <p className="mt-2 text-sm text-stone-500">برای ادامه خرید وارد حساب خود شوید.</p>
                            </div>
                            {loginError && (
                                <p className="mb-3 rounded-xl bg-red-50 p-3 text-sm leading-6 text-red-700" role="alert">
                                    {loginError}
                                </p>
                            )}
                            <InputValidation
                                name="email"
                                type="email"
                                dir="auto"
                                placeholder="ایمیل"
                                autoComplete="email"
                            />
                            <InputValidation
                                name="password"
                                type="password"
                                dir="auto"
                                placeholder="گذرواژه"
                                autoComplete="current-password"
                            />
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="mt-3 w-full rounded-xl bg-slate-800 p-3 font-bold text-white transition hover:bg-amber-700 disabled:opacity-60"
                            >
                                {isSubmitting ? "در حال ورود…" : "ورود"}
                            </button>
                        </Form>
                    )}
                </Formik>
            </section>
        </Layout>
    );
}

export default Login;
