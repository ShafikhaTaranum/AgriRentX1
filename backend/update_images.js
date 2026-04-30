const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbPath);

const updates = [
  { name: 'Mahindra 575 DI XP Plus', image_url: '/mahi.jpeg', gallery: JSON.stringify(['/mahi.jpeg', '/massey.jpeg', '/mss.jpeg', '/swaraj.jpeg']) },
  { name: 'John Deere 5310 GearPro', image_url: '/john.jpeg', gallery: JSON.stringify(['/john.jpeg', '/kubota.webp', '/eicher.jpeg', '/sonalika.jpeg']) },
  { name: 'Swaraj 855 FE', image_url: '/swaraj.jpeg', gallery: JSON.stringify(['/swaraj.jpeg', '/super.jpeg', '/mss.jpeg']) },
  { name: 'Claas Lexion 770', image_url: '/class.jpeg', gallery: JSON.stringify(['/class.jpeg', '/mahi.jpeg', '/mss.jpeg']) }
];

db.serialize(() => {
  updates.forEach(u => {
    db.run("UPDATE equipment SET image_url = ?, gallery_images = ? WHERE name = ?", [u.image_url, u.gallery, u.name], function(err) {
      if (err) {
        console.error(`Error updating ${u.name}:`, err.message);
      } else {
        console.log(`Updated ${u.name}: ${this.changes} rows shifted to local images.`);
      }
    });
  });
});

db.close();
