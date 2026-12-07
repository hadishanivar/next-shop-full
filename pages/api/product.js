import db from "@/utils/db";
import Product from "@/models/product";
import products from "@/data/products";

async function handler(req, res) {
    if (req.method !== "POST") {
        res.setHeader("Allow", ["POST"]);
        return res.status(405).json({ message: "این روش درخواست پشتیبانی نمی‌شود." });
    }

    await db.connect();
    await Product.deleteMany();
    await Product.insertMany(products);
    return res.status(200).json({ message: "فهرست نمونهٔ کتاب‌ها با موفقیت ثبت شد." });
}

export default handler;
