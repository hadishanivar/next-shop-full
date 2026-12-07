import bcrypt from "bcryptjs";

const users = [
    {
        name: "محسن",
        email: "mohsen@gmail.com",
        password: bcrypt.hashSync("12345"),
        isAdmin: true,
    },
    {
        name: "مریم",
        email: "maryam@gmail.com",
        password: bcrypt.hashSync("123456"),
        isAdmin: false,
    },
];

export default users;
