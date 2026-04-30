const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbPath);

const updates = [
  { 
    name: 'Eicher 551 Super Plus', 
    image_url: '/eicher1.jpeg', 
    gallery: JSON.stringify(['/eicher1.jpeg', '/super.jpeg']) 
  }
];

db.serialize(() => {
  updates.forEach(u => {
    db.run(
      "UPDATE equipment SET image_url = ?, gallery_images = ? WHERE name = ?", 
      [u.image_url, u.gallery, u.name], 
      function(err) {
        if (err) {
          console.error(`Error updating ${u.name}:`, err.message);
        } else {
          console.log(`Updated ${u.name} to use new image: ${this.changes} rows updated.`);
        }
      }
    );
  });
});

db.close();
