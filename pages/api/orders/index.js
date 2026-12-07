import db from "../../../utils/db";
import Order from "../../../models/order";
import { getSession } from "next-auth/react";

async function handler(req, res) {
    if (req.method !== "POST") {
        res.setHeader("Allow", ["POST"]);
        return res.status(405).json({ message: "این روش درخواست پشتیبانی نمی‌شود." });
    }

    const session = await getSession({ req });
    if (!session) {
        return res.status(401).json({ message: "برای ثبت سفارش ابتدا وارد حساب کاربری شوید." });
    }

    try {
        await db.connect();
        const order = await new Order({
            ...req.body,
            user: session.user._id,
        }).save();

        return res.status(201).json({ message: "سفارش با موفقیت ثبت شد.", order });
    } catch (error) {
        console.error("Order creation failed:", error);
        return res.status(500).json({ message: "ثبت سفارش انجام نشد. دوباره تلاش کنید." });
    }
}

export default handler;
