import { Field, useField } from "formik";
import React from "react";

function InputValidation({ label, ...props }) {
    const [field, meta, { setValue }] = useField(props);
    const fieldLabel = label || props.placeholder || props.name;

    return (
        <div className="my-2 w-full">
            <label className="sr-only" htmlFor={props.id || props.name}>
                {fieldLabel}
            </label>
            <Field
                {...field}
                {...props}
                id={props.id || props.name}
                onInput={(event) => setValue(props.name, event.target.value)}
                className="w-full rounded-xl border border-stone-300 bg-white p-3 text-right text-stone-800 placeholder:text-stone-400 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-100"
            />
            {meta?.error ? (
                <small className="mt-1 block text-sm text-red-600" role="alert">
                    {meta.error}
                </small>
            ) : null}
        </div>
    );
}

export default InputValidation;
