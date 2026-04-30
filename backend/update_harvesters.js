const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbPath);

const updates = [
  { name: 'Kartar 4000 Self Propelled', image_url: '/kartar.jpeg', gallery: JSON.stringify(['/kartar.jpeg', '/class.jpeg']) },
  { name: 'Preet 987 Combine', image_url: '/preet.jpg.jpeg', gallery: JSON.stringify(['/preet.jpg.jpeg', '/mss.jpeg']) },
  { name: 'Standard S-450 Harvester', image_url: '/super.jpeg', gallery: JSON.stringify(['/super.jpeg', '/mss.jpeg']) }
];

db.serialize(() => {
  updates.forEach(u => {
    // Check if it exists, if not maybe just update by name and see
    db.run("UPDATE equipment SET image_url = ?, gallery_images = ? WHERE name LIKE ?", [u.image_url, u.gallery, `%${u.name}%`], function(err) {
      if (err) {
        console.error(`Error updating ${u.name}:`, err.message);
      } else {
        console.log(`Updated ${u.name}: ${this.changes} rows updated.`);
      }
    });
  });
});

db.close();
