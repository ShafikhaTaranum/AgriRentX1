const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const dbPath = path.join(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbPath);

const seedEquipment = [
  { 
    owner_id: 1, name: 'Mahindra 575 DI XP Plus', type: 'Tractors', hourly_rate: 650, location: 'Sangli, MH', 
    image_url: '/mahi.jpeg', 
    description: 'Powerful 47 HP tractor, perfect for hard soil and haulage.', 
    horsepower: '47 HP', fuel_type: 'Diesel', year: 2023, drive_type: '2WD', hours: 120, weight: '1,900 kg',
    gallery_images: JSON.stringify(['/mahi.jpeg', '/massey.jpeg', '/mss.jpeg', '/swaraj.jpeg'])
  },
  { 
    owner_id: 1, name: 'John Deere 5310 GearPro', type: 'Tractors', hourly_rate: 900, location: 'Satara, MH', 
    image_url: '/john.jpeg', 
    description: 'Premium 55 HP tractor with high-end features and dual clutch.', 
    horsepower: '55 HP', fuel_type: 'Diesel', year: 2024, drive_type: '4WD', hours: 45, weight: '2,100 kg',
    gallery_images: JSON.stringify(['/john.jpeg', '/kubota.webp', '/eicher1.jpeg', '/sonalika.jpeg'])
  },
  { 
    owner_id: 1, name: 'Swaraj 855 FE', type: 'Tractors', hourly_rate: 750, location: 'Kolhapur, MH', 
    image_url: '/swaraj.jpeg', 
    description: 'Legendary 52 HP tractor known for its reliability and power.', 
    horsepower: '52 HP', fuel_type: 'Diesel', year: 2022, drive_type: '2WD', hours: 350, weight: '2,000 kg',
    gallery_images: JSON.stringify(['/swaraj.jpeg', '/super.jpeg', '/mss.jpeg'])
  },
  { 
    owner_id: 1, name: 'Claas Lexion 770', type: 'Harvesting', hourly_rate: 4800, location: 'Pune, MH', 
    image_url: '/class.jpeg', 
    description: 'World-class combine harvester for maximum throughput.', 
    horsepower: '585 HP', fuel_type: 'Diesel', year: 2023, drive_type: 'Tracks', hours: 150, weight: '18,500 kg',
    gallery_images: JSON.stringify(['/class.jpeg', '/mahi.jpeg', '/mss.jpeg'])
  },
  { 
    owner_id: 1, name: 'Eicher 551 Super Plus', type: 'Tractors', hourly_rate: 550, location: 'Baramati, MH', 
    image_url: '/eicher1.jpeg', 
    description: 'Reliable and fuel-efficient tractor for mixed farming.', 
    horsepower: '50 HP', fuel_type: 'Diesel', year: 2022, drive_type: '2WD', hours: 250, weight: '2,100 kg',
    gallery_images: JSON.stringify(['/eicher1.jpeg', '/super.jpeg'])
  },
  { 
    owner_id: 1, name: 'Kubota MU4501 WD', type: 'Tractors', hourly_rate: 700, location: 'Nashik, MH', 
    image_url: '/kubota.webp', 
    description: 'Modern Japanese technology for precise and comfortable farming.', 
    horsepower: '45 HP', fuel_type: 'Diesel', year: 2024, drive_type: '4WD', hours: 80, weight: '1,850 kg',
    gallery_images: JSON.stringify(['/kubota.webp', '/john.jpeg'])
  },
  { 
    owner_id: 1, name: 'Massey Ferguson 9500 Smart', type: 'Tractors', hourly_rate: 600, location: 'Nagpur, MH', 
    image_url: '/mss.jpeg', 
    description: 'The standard for haulage and tough soil conditions.', 
    horsepower: '58 HP', fuel_type: 'Diesel', year: 2021, drive_type: '2WD', hours: 450, weight: '2,250 kg',
    gallery_images: JSON.stringify(['/mss.jpeg', '/massey.jpeg'])
  },
  { 
    owner_id: 1, name: 'Sonalika Tiger DI 65', type: 'Tractors', hourly_rate: 850, location: 'Solapur, MH', 
    image_url: '/sonalika.jpeg', 
    description: 'Powerful Tiger series tractor for advanced agricultural needs.', 
    horsepower: '65 HP', fuel_type: 'Diesel', year: 2024, drive_type: '4WD', hours: 20, weight: '2,300 kg',
    gallery_images: JSON.stringify(['/sonalika.jpeg', '/super.jpeg'])
  },
  { 
    owner_id: 1, name: 'Kartar 4000 Self Propelled', type: 'Harvesting', hourly_rate: 3100, location: 'Sangli, MH', 
    image_url: '/kartar.jpeg', 
    description: 'High-performance self-propelled harvester for multi-crop fields.', 
    horsepower: '101 HP', fuel_type: 'Diesel', year: 2023, drive_type: '4WD', hours: 120, weight: '8,500 kg',
    gallery_images: JSON.stringify(['/kartar.jpeg', '/class.jpeg'])
  },
  { 
    owner_id: 1, name: 'Preet 987 Combine', type: 'Harvesting', hourly_rate: 2900, location: 'Pune, MH', 
    image_url: '/preet.jpg.jpeg', 
    description: 'Versatile combine harvester designed for Indian crop conditions.', 
    horsepower: '105 HP', fuel_type: 'Diesel', year: 2023, drive_type: 'Tracks', hours: 210, weight: '9,200 kg',
    gallery_images: JSON.stringify(['/preet.jpg.jpeg', '/mss.jpeg'])
  },
  { 
    owner_id: 1, name: 'Standard S-450 Harvester', type: 'Harvesting', hourly_rate: 4200, location: 'Satara, MH', 
    image_url: '/super.jpeg', 
    description: 'Premium harvesting technology with superior grain cleaning.', 
    horsepower: '110 HP', fuel_type: 'Diesel', year: 2024, drive_type: '4WD', hours: 45, weight: '10,100 kg',
    gallery_images: JSON.stringify(['/super.jpeg', '/mss.jpeg'])
  }
];

db.serialize(() => {
  console.log('Truncating equipment table...');
  db.run("DELETE FROM equipment", (err) => {
    if (err) {
      console.error('Error truncating table:', err.message);
      process.exit(1);
    }
    
    console.log('Resetting AUTOINCREMENT counter...');
    db.run("DELETE FROM sqlite_sequence WHERE name='equipment'");

    console.log('Inserting verified machinery data...');
    const stmt = db.prepare(`
      INSERT INTO equipment (
        owner_id, name, type, hourly_rate, location, image_url, 
        description, horsepower, fuel_type, year, drive_type, hours, weight, gallery_images
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    seedEquipment.forEach(item => {
      stmt.run(
        item.owner_id, item.name, item.type, item.hourly_rate, 
        item.location, item.image_url, item.description, 
        item.horsepower, item.fuel_type, item.year, 
        item.drive_type, item.hours, item.weight, 
        item.gallery_images
      );
    });

    stmt.finalize();
    console.log('Database master reset complete. 11 items inserted.');
    db.close();
  });
});
