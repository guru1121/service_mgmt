import sql from 'mysql2';
import dotenv from 'dotenv';

dotenv.config();

const conn = sql.createConnection({
    user: process.env.USER,
    host: process.env.HOST,
    database: process.env.DATABASE,
    password: process.env.PASSWORD || "",
});

conn.connect(function(err){
    if(err) throw err;
    console.log("Database connected")
})

export default conn;