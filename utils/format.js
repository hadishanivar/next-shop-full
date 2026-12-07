const persianNumberFormatter = new Intl.NumberFormat("fa-IR", {
    maximumFractionDigits: 0,
});

export function formatNumber(value) {
    const number = Number(value);
    return persianNumberFormatter.format(Number.isFinite(number) ? number : 0);
}

export function formatPrice(value) {
    return `${formatNumber(value)} تومان`;
}

export function formatPaymentMethod(method) {
    if (method === "gateway" || method === "Gateway") return "پرداخت از طریق درگاه بانکی";
    if (method === "offline" || method === "Offline Payment") return "پرداخت هنگام تحویل";
    return method || "انتخاب نشده";
}
