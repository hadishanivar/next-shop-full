import React from "react";

const steps = ["ورود", "اطلاعات ارسال", "روش پرداخت", "ثبت سفارش"];

function CheckoutWizard({ activeStep = 0 }) {
    return (
        <ol aria-label="مراحل ثبت سفارش" className="mb-6 flex w-full flex-wrap">
            {steps.map((title, index) => (
                <li
                    key={title}
                    aria-current={index === activeStep ? "step" : undefined}
                    className={`flex-1 border-b-2 px-1 pb-2 text-center text-xs sm:text-sm ${
                        index <= activeStep
                            ? "border-blue-600 font-bold text-blue-700"
                            : "border-stone-300 text-stone-400"
                    }`}
                >
                    <span className="ml-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-stone-100 text-xs">
                        {index < activeStep ? "✓" : index + 1}
                    </span>
                    {title}
                </li>
            ))}
        </ol>
    );
}

export default CheckoutWizard;
