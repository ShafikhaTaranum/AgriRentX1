const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbPath);

const newEquipment = [
  { 
    owner_id: 1, name: 'Eicher 380 Super DI', type: 'Tractors', hourly_rate: 550, location: 'Baramati, MH', 
    image_url: '/eicher.jpeg', 
    description: 'Reliable and fuel-efficient tractor for mixed farming.', 
    horsepower: '40 HP', fuel_type: 'Diesel', year: 2022, drive_type: '2WD', hours: 250, weight: '1,800 kg',
    gallery: JSON.stringify(['/eicher.jpeg', '/super.jpeg'])
  },
  { 
    owner_id: 1, name: 'Kubota MU4501', type: 'Tractors', hourly_rate: 700, location: 'Nashik, MH', 
    image_url: '/kubota.webp', 
    description: 'Modern Japanese technology for precise and comfortable farming.', 
    horsepower: '45 HP', fuel_type: 'Diesel', year: 2024, drive_type: '2WD', hours: 80, weight: '1,850 kg',
    gallery: JSON.stringify(['/kubota.webp', '/john.jpeg'])
  },
  { 
    owner_id: 1, name: 'Massey Ferguson 241 DI', type: 'Tractors', hourly_rate: 600, location: 'Nagpur, MH', 
    image_url: '/massey.jpeg', 
    description: 'The standard for haulage and tough soil conditions.', 
    horsepower: '42 HP', fuel_type: 'Diesel', year: 2021, drive_type: '2WD', hours: 450, weight: '1,950 kg',
    gallery: JSON.stringify(['/massey.jpeg', '/mss.jpeg'])
  },
  { 
    owner_id: 1, name: 'Sonalika Tiger DI 65', type: 'Tractors', hourly_rate: 850, location: 'Solapur, MH', 
    image_url: '/sonalika.jpeg', 
    description: 'Powerful Tiger series tractor for advanced agricultural needs.', 
    horsepower: '65 HP', fuel_type: 'Diesel', year: 2024, drive_type: '4WD', hours: 20, weight: '2,300 kg',
    gallery: JSON.stringify(['/sonalika.jpeg', '/super.jpeg'])
  }
];

db.serialize(() => {
  const stmt = db.prepare("INSERT INTO equipment (owner_id, name, type, hourly_rate, location, image_url, description, horsepower, fuel_type, year, drive_type, hours, weight, gallery_images) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
  
  newEquipment.forEach(u => {
    // Check if it already exists to avoid duplicates
    db.get("SELECT id FROM equipment WHERE name = ?", [u.name], (err, row) => {
      if (!row) {
        stmt.run(u.owner_id, u.name, u.type, u.hourly_rate, u.location, u.image_url, u.description, u.horsepower, u.fuel_type, u.year, u.drive_type, u.hours, u.weight, u.gallery, function(err) {
          if (err) {
            console.error(`Error adding ${u.name}:`, err.message);
          } else {
            console.log(`Added ${u.name} with ID: ${this.lastID}`);
          }
        });
      } else {
        console.log(`${u.name} already exists, skipping.`);
      }
    });
  });
});

// Give it some time to finish before closing
setTimeout(() => {
  db.close();
  console.log('Database operation finished.');
}, 2000);
