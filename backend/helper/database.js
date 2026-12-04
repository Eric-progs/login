import mariadb from "mariadb";

const pool = mariadb.createPool({
  host: "localhost",
  user: "root",
  database: "attendance",
  password: "",
  connectionLimit: 5
});

//HELPER FUNCTION
export async function getUserPassword(email) {
  const result = await pool.query("SELECT password FROM users WHERE email = ?", [email]);
  return result[0]?.password ?? null;
}

export async function insertUser({ username, email, course, password }) {
  const result = await pool.query("INSERT INTO users(username, email, course, password) VALUES (?, ?, ?, ?)", [username, email, course, password]);
  return result;
}

export async function getUserInfo(email) {
  const result = await pool.query("SELECT username, course FROM users WHERE email = ?", [email]);
  return result[0];
}

//TESTING
async function testConnection() {
  let conn;
  try {
    conn = await pool.getConnection();
    const rows = await conn.query("SELECT 1 AS ok");
    console.log("Connected!", rows);
  }
  catch (err) {
    console.error("Connection failed!", err.message);
  }
  finally {
    if (conn) conn.release();
  }
}

testConnection();
