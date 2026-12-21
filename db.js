const {DatabaseSync}=require ('node:sqlite');
const db= new DatabaseSync('todos.db');
db.exec('CREATE TABLE IF NOT EXISTS todos(id INTEGER PRIMARY KEY AUTOINCREMENT, tugas TEXT NOT NULL, selesai INTEGER NOT NULL DEFAULT 0, user_id INTEGER) ');
console.log('nyala');
module.exports =db;
db.exec("CREATE TABLE IF NOT EXISTS users ( id INTEGER PRIMARY KEY AUTOINCREMENT, email TEXT NOT NULL UNIQUE, password TEXT NOT NULL)");
db.exec("CREATE TABLE IF NOT EXISTS tokens (token TEXT PRIMARY KEY, user_id INTEGER NOT NULL, expires_at INTEGER)");
