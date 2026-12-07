import db from "@/utils/db";
import users from "@/data/users";
import User from "@/models/user";

async function handler(req, res) {
    if (req.method !== "POST") {
        res.setHeader("Allow", ["POST"]);
        return res.status(405).json({ message: "این روش درخواست پشتیبانی نمی‌شود." });
    }

    await db.connect();
    await User.deleteMany();
    await User.insertMany(users);
    return res.status(200).json({ message: "کاربران نمونه با موفقیت ثبت شدند." });
}

export default handler;
