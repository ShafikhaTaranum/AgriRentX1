const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const dbPath = path.join(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbPath);

const correctEntry = {
  owner_id: 1,
  name: 'Massey Ferguson 9500 Smart',
  type: 'Tractors',
  hourly_rate: 600,
  location: 'Nagpur, MH',
  image_url: '/mss.jpeg',
  description: 'The standard for haulage and tough soil conditions.',
  horsepower: '58 HP',
  fuel_type: 'Diesel',
  year: 2021,
  drive_type: '2WD',
  hours: 450,
  weight: '2,250 kg',
  gallery_images: JSON.stringify(['/mss.jpeg'])
};

db.serialize(() => {
  console.log('Deleting duplicate Massey 9500 Smart entries...');
  db.run("DELETE FROM equipment WHERE name LIKE '%Massey Ferguson 9500 Smart%'", (err) => {
    if (err) console.error(err.message);

    console.log('Inserting fresh Massey 9500 Smart entry...');
    const stmt = db.prepare(`
      INSERT INTO equipment (
        owner_id, name, type, hourly_rate, location, image_url, 
        description, horsepower, fuel_type, year, drive_type, hours, weight, gallery_images
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    stmt.run(
      correctEntry.owner_id, correctEntry.name, correctEntry.type, correctEntry.hourly_rate,
      correctEntry.location, correctEntry.image_url, correctEntry.description,
      correctEntry.horsepower, correctEntry.fuel_type, correctEntry.year,
      correctEntry.drive_type, correctEntry.hours, correctEntry.weight,
      correctEntry.gallery_images
    );
    stmt.finalize();
    console.log('Database cleanup complete.');
    db.close();
  });
});
