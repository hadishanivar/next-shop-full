import React, { useContext } from "react";
import Layout from "@/components/Layout";
import CheckoutWizard from "@/components/CheckoutWizard";
import { StoreContext } from "@/context/store";
import saveShippingData from "@/context/actions/saveShippingData";
import Cookie from "js-cookie";
import { useRouter } from "next/router";
import { Form, Formik } from "formik";
import InputValidation from "@/components/inputs/inputValidation";
import { shippingValidation } from "@/components/schema/validation";

function ShippingPage() {
    const { state, dispatch } = useContext(StoreContext);
    const { cart } = state;
    const router = useRouter();
    const initialValues = {
        name: cart.shippingData?.name ?? "",
        address: cart.shippingData?.address ?? "",
        postalCode: cart.shippingData?.postalCode ?? "",
    };

    const submitHandler = ({ name, address, postalCode }) => {
        const shippingData = { name, address, postalCode };
        saveShippingData(shippingData, dispatch);
        Cookie.set("cart", JSON.stringify({ ...cart, shippingData }));
        router.push("/payment");
    };

    return (
        <Layout title="اطلاعات ارسال">
            <CheckoutWizard activeStep={1} />
            <section className="mx-auto max-w-2xl rounded-2xl bg-white p-5 shadow-sm sm:p-8">
                <h1 className="text-2xl font-extrabold">نشانی تحویل سفارش</h1>
                <p className="mt-2 text-sm leading-7 text-stone-500">اطلاعات گیرنده و نشانی پستی را وارد کنید.</p>
                <Formik
                    initialValues={initialValues}
                    onSubmit={submitHandler}
                    validationSchema={shippingValidation}
                    enableReinitialize
                >
                    {() => (
                        <Form className="mt-4 flex flex-wrap">
                            <InputValidation name="name" label="نام و نام خانوادگی" placeholder="نام و نام خانوادگی" autoComplete="name" />
                            <InputValidation name="address" label="نشانی کامل" placeholder="نشانی کامل" autoComplete="street-address" />
                            <InputValidation name="postalCode" label="کد پستی" placeholder="کد پستی" inputMode="numeric" />
                            <button type="submit" className="mt-4 rounded-xl bg-slate-800 px-6 py-3 font-bold text-white transition hover:bg-amber-700">
                                ادامه به روش پرداخت
                            </button>
                        </Form>
                    )}
                </Formik>
            </section>
        </Layout>
    );
}

ShippingPage.auth = true;
export default ShippingPage;
