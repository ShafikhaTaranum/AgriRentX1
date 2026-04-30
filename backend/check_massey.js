const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const dbPath = path.join(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbPath);

console.log('Querying database for Massey 9500 Smart...');
db.all("SELECT id, name, image_url FROM equipment WHERE name LIKE '%Massey%'", (err, rows) => {
  if (err) {
    console.error(err.message);
    return;
  }
  console.log(JSON.stringify(rows, null, 2));
  db.close();
});
