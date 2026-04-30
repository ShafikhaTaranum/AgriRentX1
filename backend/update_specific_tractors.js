const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbPath);

const updates = [
  { 
    oldName: 'Eicher 380 Super DI', 
    newName: 'Eicher 551 Super Plus', 
    image_url: '/eicher.jpeg', 
    gallery: JSON.stringify(['/eicher.jpeg', '/super.jpeg']) 
  },
  { 
    oldName: 'Massey Ferguson 241 DI', 
    newName: 'Massey Ferguson 9500 Smart', 
    image_url: '/mss.jpeg', 
    gallery: JSON.stringify(['/mss.jpeg', '/massey.jpeg']) 
  },
  { 
    oldName: 'Kubota MU4501', 
    newName: 'Kubota MU4501 WD', 
    image_url: '/kubota.webp', 
    gallery: JSON.stringify(['/kubota.webp', '/john.jpeg']) 
  }
];

db.serialize(() => {
  updates.forEach(u => {
    db.run(
      "UPDATE equipment SET name = ?, image_url = ?, gallery_images = ? WHERE name = ? OR name LIKE ?", 
      [u.newName, u.image_url, u.gallery, u.oldName, `%${u.oldName}%`], 
      function(err) {
        if (err) {
          console.error(`Error updating ${u.oldName}:`, err.message);
        } else {
          console.log(`Updated ${u.oldName} to ${u.newName}: ${this.changes} rows updated.`);
        }
      }
    );
  });
});

db.close();
