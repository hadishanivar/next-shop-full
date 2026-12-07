import * as Yup from "yup";

export const loginValidation = Yup.object().shape({
    email: Yup.string()
        .email("لطفاً یک نشانی ایمیل معتبر وارد کنید.")
        .required("وارد کردن ایمیل الزامی است."),
    password: Yup.string().required("وارد کردن گذرواژه الزامی است."),
});

export const shippingValidation = Yup.object().shape({
    name: Yup.string().trim().required("نام و نام خانوادگی را وارد کنید."),
    address: Yup.string().trim().required("نشانی را وارد کنید."),
    postalCode: Yup.string().trim().required("کد پستی را وارد کنید."),
});
