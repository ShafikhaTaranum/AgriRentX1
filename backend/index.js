const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const dotenv = require('dotenv');
const path = require('path');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const stripe = require('stripe');
const nodemailer = require('nodemailer');
const multer = require('multer');

dotenv.config();
const JWT_SECRET = process.env.JWT_SECRET || 'your_super_secret_key_here';
const STRIPE_SECRET = process.env.STRIPE_SECRET_KEY || 'sk_test_your_key';
const stripe_client = stripe(STRIPE_SECRET);

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// ============ EMAIL CONFIGURATION ============
const emailTransporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER || 'your-email@gmail.com',
    pass: process.env.EMAIL_PASSWORD || 'your-app-password'
  }
});

// Helper function to send emails
async function sendEmail(to, subject, htmlContent) {
  try {
    await emailTransporter.sendMail({
      from: process.env.EMAIL_USER || 'agrirent@gmail.com',
      to,
      subject,
      html: htmlContent
    });
    console.log(`Email sent to ${to}`);
  } catch (error) {
    console.error('Email sending error:', error.message);
  }
}

// ============ FILE UPLOAD CONFIGURATION ============
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, 'uploads'));
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});
const upload = multer({ storage });

// Initialize SQLite database
const dbPath = path.resolve(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error opening database', err.message);
  } else {
    console.log('Connected to the SQLite database.');
    
    // Create necessary tables
    db.serialize(() => {
      // Users table
      db.run(`CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        email TEXT UNIQUE,
        password TEXT,
        aadhar_id TEXT,
        role TEXT,
        kyc_status TEXT DEFAULT 'pending',
        kyc_document_url TEXT
      )`);

      // Equipment table
      db.run(`CREATE TABLE IF NOT EXISTS equipment (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        owner_id INTEGER,
        name TEXT,
        type TEXT,
        hourly_rate REAL,
        location TEXT,
        image_url TEXT,
        description TEXT,
        min_rental_period INTEGER DEFAULT 1,
        total_days_available INTEGER DEFAULT 30,
        weekend_availability INTEGER DEFAULT 1,
        horsepower TEXT,
        fuel_type TEXT,
        year INTEGER,
        drive_type TEXT,
        hours INTEGER,
        weight TEXT,
        FOREIGN KEY(owner_id) REFERENCES users(id)
      )`, (err) => {
        if (!err) {
          // Check for new columns and add them if they don't exist
          const columnsToVerify = [
            { name: 'min_rental_period', type: 'INTEGER DEFAULT 1' },
            { name: 'total_days_available', type: 'INTEGER DEFAULT 30' },
            { name: 'weekend_availability', type: 'INTEGER DEFAULT 1' },
            { name: 'horsepower', type: 'TEXT' },
            { name: 'fuel_type', type: 'TEXT' },
            { name: 'year', type: 'INTEGER' },
            { name: 'drive_type', type: 'TEXT' },
            { name: 'hours', type: 'INTEGER' },
            { name: 'weight', type: 'TEXT' },
            { name: 'gallery_images', type: 'TEXT' }
          ];

          columnsToVerify.forEach(col => {
            db.run(`ALTER TABLE equipment ADD COLUMN ${col.name} ${col.type}`, (alterErr) => {
              if (alterErr) {
                // Ignore error if column already exists
                if (!alterErr.message.includes('duplicate column name')) {
                  console.log(`Migration Note: ${alterErr.message}`);
                }
              } else {
                console.log(`Column ${col.name} added to equipment table.`);
              }
            });
          });
        }
      });

      // Bookings table
      db.run(`CREATE TABLE IF NOT EXISTS bookings (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        equipment_id INTEGER,
        renter_id INTEGER,
        start_time TEXT,
        end_time TEXT,
        total_cost REAL,
        status TEXT,
        contract_agreed INTEGER DEFAULT 0,
        FOREIGN KEY(equipment_id) REFERENCES equipment(id),
        FOREIGN KEY(renter_id) REFERENCES users(id)
      )`);

      // Reviews table
      db.run(`CREATE TABLE IF NOT EXISTS reviews (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        equipment_id INTEGER,
        reviewer_id INTEGER,
        rating INTEGER CHECK(rating >= 1 AND rating <= 5),
        comment TEXT,
        created_at TEXT DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY(equipment_id) REFERENCES equipment(id),
        FOREIGN KEY(reviewer_id) REFERENCES users(id)
      )`);

      // Payments table
      db.run(`CREATE TABLE IF NOT EXISTS payments (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        booking_id INTEGER,
        amount REAL,
        currency TEXT DEFAULT 'USD',
        stripe_payment_id TEXT,
        status TEXT,
        created_at TEXT DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY(booking_id) REFERENCES bookings(id)
      )`);

      console.log('Database tables verified/created');
      
      // Seed default user
      db.get("SELECT COUNT(*) as count FROM users", async (err, row) => {
        if (row && row.count === 0) {
          const hashedPassword = await bcrypt.hash('password123', 10);
          db.run('INSERT INTO users (name, email, password, role, aadhar_id, kyc_status) VALUES (?, ?, ?, ?, ?, ?)', 
            ['Farmer Ali', 'farmer@example.com', hashedPassword, 'farmer', '123456789012', 'verified'], 
            (err) => {
              if (!err) console.log('Default test user seeded.');
            }
          );
        }
      });

      // Seed data for equipment if empty
      db.get("SELECT COUNT(*) as count FROM equipment", (err, row) => {
        if (row && row.count === 0) {
          const seedEquipment = [
            { 
              owner_id: 1, name: 'Mahindra 575 DI XP Plus', type: 'Tractors', hourly_rate: 650, location: 'Sangli, MH', 
              image_url: '/mahi.jpeg', 
              description: 'Powerful 47 HP tractor, perfect for hard soil and haulage.', 
              horsepower: '47 HP', fuel_type: 'Diesel', year: 2023, drive_type: '2WD', hours: 120, weight: '1,900 kg',
              gallery_images: JSON.stringify([
                '/mahi.jpeg',
                '/massey.jpeg',
                '/mss.jpeg',
                '/swaraj.jpeg'
              ])
            },
            { 
              owner_id: 1, name: 'John Deere 5310 GearPro', type: 'Tractors', hourly_rate: 900, location: 'Satara, MH', 
              image_url: '/john.jpeg', 
              description: 'Premium 55 HP tractor with high-end features and dual clutch.', 
              horsepower: '55 HP', fuel_type: 'Diesel', year: 2024, drive_type: '4WD', hours: 45, weight: '2,100 kg',
              gallery_images: JSON.stringify([
                '/john.jpeg',
                '/kubota.webp',
                '/eicher.jpeg',
                '/sonalika.jpeg'
              ])
            },
            { 
              owner_id: 1, name: 'Swaraj 855 FE', type: 'Tractors', hourly_rate: 750, location: 'Kolhapur, MH', 
              image_url: '/swaraj.jpeg', 
              description: 'Legendary 52 HP tractor known for its reliability and power.', 
              horsepower: '52 HP', fuel_type: 'Diesel', year: 2022, drive_type: '2WD', hours: 350, weight: '2,000 kg',
              gallery_images: JSON.stringify([
                '/swaraj.jpeg',
                '/super.jpeg',
                '/mss.jpeg'
              ])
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

          const stmt = db.prepare("INSERT INTO equipment (owner_id, name, type, hourly_rate, location, image_url, description, horsepower, fuel_type, year, drive_type, hours, weight, gallery_images) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
          seedEquipment.forEach(item => {
            stmt.run(item.owner_id, item.name, item.type, item.hourly_rate, item.location, item.image_url, item.description, item.horsepower, item.fuel_type, item.year, item.drive_type, item.hours, item.weight, item.gallery_images);
          });
          stmt.finalize();
          console.log('Seed machinery data added.');

          // Seed sample bookings for user ID 1
          const seedBookings = [
            { equipment_id: 1, renter_id: 1, start_time: '2024-03-20', end_time: '2024-03-21', total_cost: 7800, status: 'confirmed' },
            { equipment_id: 4, renter_id: 1, start_time: '2024-03-25', end_time: '2024-03-26', total_cost: 45000, status: 'pending' }
          ];
          const bookingStmt = db.prepare("INSERT INTO bookings (equipment_id, renter_id, start_time, end_time, total_cost, status, contract_agreed) VALUES (?, ?, ?, ?, ?, ?, ?)");
          seedBookings.forEach(b => {
            bookingStmt.run(b.equipment_id, b.renter_id, b.start_time, b.end_time, b.total_cost, b.status, 1);
          });
          bookingStmt.finalize();
          console.log('Seed booking data added.');
        }
      });
    });
  }
});

// Basic route to check if server is running
app.get('/', (req, res) => {
  res.json({ message: 'AgriRent API is running' });
});

// --- API Routes (To be expanded) ---

// Middleware for protected routes
function authenticateToken(req, res, next) {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Format: "Bearer <token>"
    
    if (!token) return res.status(401).json({ error: "Access denied, no token provided" });
    
    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) return res.status(403).json({ error: "Invalid or expired token" });
        req.user = user;
        next();
    });
}

// Auth Routes
app.post('/api/auth/register', async (req, res) => {
  const { name, email, password, role } = req.body;
  if (!name || !email || !password || !role) {
      return res.status(400).json({ error: "Missing required fields" });
  }

  try {
      const hashedPassword = await bcrypt.hash(password, 10);
      const sql = 'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)';
      db.run(sql, [name, email, hashedPassword, role], function(err) {
        if (err) {
          return res.status(400).json({ error: "Error creating user (email may already exist)" });
        }
        res.status(201).json({ id: this.lastID, name, email, role });
      });
  } catch (error) {
      res.status(500).json({ error: "Server error during registration" });
  }
});

// Sign Up Route (for frontend signup form)
app.post('/api/auth/signup', async (req, res) => {
  const { fullName, aadharId, email, password } = req.body;
  
  if (!fullName || !aadharId || !email || !password) {
      return res.status(400).json({ error: "Missing required fields" });
  }

  try {
      const hashedPassword = await bcrypt.hash(password, 10);
      const sql = 'INSERT INTO users (name, email, password, aadhar_id, role) VALUES (?, ?, ?, ?, ?)';
      db.run(sql, [fullName, email, hashedPassword, aadharId, 'farmer'], function(err) {
        if (err) {
          if (err.message.includes('UNIQUE')) {
            return res.status(400).json({ error: "Email already exists" });
          }
          return res.status(400).json({ error: "Error creating user" });
        }
        
        const token = jwt.sign(
            { id: this.lastID, role: 'farmer' }, 
            JWT_SECRET, 
            { expiresIn: '24h' }
        );
        
        res.status(201).json({ 
            token, 
            user: { 
                id: this.lastID, 
                name: fullName, 
                email, 
                role: 'farmer' 
            } 
        });
      });
  } catch (error) {
      res.status(500).json({ error: "Server error during signup" });
  }
});

app.post('/api/auth/login', (req, res) => {
    const { email, password } = req.body;
    
    if (!email || !password) {
        return res.status(400).json({ error: "Missing email or password" });
    }
    
    const sql = 'SELECT * FROM users WHERE email = ?';
    db.get(sql, [email], async (err, row) => {
        if (err) {
             return res.status(500).json({ error: err.message });
        }
        if (!row) {
            return res.status(401).json({ error: "Invalid credentials" });
        }
        
        try {
            const validPassword = await bcrypt.compare(password, row.password);
            if (!validPassword) {
                return res.status(401).json({ error: "Invalid credentials" });
            }
            
            const token = jwt.sign(
                { id: row.id, role: row.role }, 
                JWT_SECRET, 
                { expiresIn: '24h' }
            );
            res.json({ token, user: { id: row.id, name: row.name, role: row.role, email: row.email } });
        } catch (error) {
            res.status(500).json({ error: "Server error during login" });
        }
    });
});

// User Routes
app.get('/api/users', (req, res) => {
    const sql = 'SELECT id, name, email, role, kyc_status, kyc_document_url FROM users';
    db.all(sql, [], (err, rows) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json(rows);
    });
});

// Upload KYC Document
app.post('/api/users/kyc', authenticateToken, upload.single('document'), (req, res) => {
    if (!req.file) {
        return res.status(400).json({ error: "No document file provided" });
    }
    
    const userId = req.user.id;
    const documentUrl = `/uploads/${req.file.filename}`;
    
    const sql = "UPDATE users SET kyc_document_url = ?, kyc_status = 'uploaded' WHERE id = ?";
    db.run(sql, [documentUrl, userId], function(err) {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        
        res.json({
            message: "KYC document uploaded successfully. Awaiting verification.",
            documentUrl
        });
    });
});

// Equipment Routes
app.get('/api/equipment', (req, res) => {
    const { location, type, query, min_price, max_price, sort } = req.query;
    
    // Join users table to get the farmer's name
    let sql = `
        SELECT e.*, u.name as owner_name, 
        (SELECT AVG(rating) FROM reviews WHERE equipment_id = e.id) as average_rating,
        (SELECT COUNT(*) FROM reviews WHERE equipment_id = e.id) as total_reviews
        FROM equipment e
        JOIN users u ON e.owner_id = u.id
        WHERE 1=1
    `;
    const params = [];

    if (location) {
        sql += ' AND e.location LIKE ?';
        params.push(`%${location}%`);
    }
    if (type && type !== 'All Equipment') {
        sql += ' AND e.type = ?';
        params.push(type);
    }
    if (query) {
        sql += ' AND (e.name LIKE ? OR e.description LIKE ? OR u.name LIKE ?)';
        params.push(`%${query}%`, `%${query}%`, `%${query}%`);
    }
    if (min_price) {
        sql += ' AND e.hourly_rate >= ?';
        params.push(min_price);
    }
    if (max_price) {
        sql += ' AND e.hourly_rate <= ?';
        params.push(max_price);
    }

    // Handle sorting
    if (sort === 'Price: Low to High') {
        sql += ' ORDER BY e.hourly_rate ASC';
    } else if (sort === 'Price: High to Low') {
        sql += ' ORDER BY e.hourly_rate DESC';
    } else if (sort === 'Most Popular') {
        sql += ' ORDER BY total_reviews DESC';
    }

    db.all(sql, params, (err, rows) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json(rows);
    });
});

app.get('/api/equipment/:id', (req, res) => {
    const sql = 'SELECT * FROM equipment WHERE id = ?';
    db.get(sql, [req.params.id], (err, row) => {
        if (err) {
          return res.status(500).json({ error: err.message });
        }
        if (!row) {
             return res.status(404).json({ error: "Equipment not found" });
        }
        res.json(row);
    });
});

app.post('/api/equipment', authenticateToken, (req, res) => {
    const { 
        owner_id, name, type, hourly_rate, location, image_url, description,
        min_rental_period, total_days_available, weekend_availability 
    } = req.body;
    
    if (!owner_id || !name || !type || !hourly_rate || !location) {
        return res.status(400).json({ error: "Missing required fields" });
    }
    
    const sql = `INSERT INTO equipment (
        owner_id, name, type, hourly_rate, location, image_url, description, 
        min_rental_period, total_days_available, weekend_availability
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;
    
    db.run(sql, [
        owner_id, name, type, hourly_rate, location, image_url, description,
        min_rental_period || 1, total_days_available || 30, weekend_availability !== undefined ? weekend_availability : 1
    ], function(err) {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.status(201).json({ 
            id: this.lastID, owner_id, name, type, hourly_rate, location, image_url, description 
        });
    });
});

app.put('/api/equipment/:id', authenticateToken, (req, res) => {
    const { 
        name, type, hourly_rate, location, image_url, description,
        min_rental_period, total_days_available, weekend_availability 
    } = req.body;
    const equipmentId = req.params.id;
    
    const sql = `UPDATE equipment SET 
        name = ?, type = ?, hourly_rate = ?, location = ?, image_url = ?, description = ?,
        min_rental_period = ?, total_days_available = ?, weekend_availability = ?
        WHERE id = ?`;
        
    db.run(sql, [
        name, type, hourly_rate, location, image_url, description, 
        min_rental_period, total_days_available, weekend_availability,
        equipmentId
    ], function(err) {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        if (this.changes === 0) {
            return res.status(404).json({ error: "Equipment not found" });
        }
        res.json({ message: "Equipment updated successfully" });
    });
});

app.delete('/api/equipment/:id', authenticateToken, (req, res) => {
    const equipmentId = req.params.id;
    
    const sql = 'DELETE FROM equipment WHERE id = ?';
    db.run(sql, [equipmentId], function(err) {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        if (this.changes === 0) {
            return res.status(404).json({ error: "Equipment not found" });
        }
        res.json({ message: "Equipment deleted successfully" });
    });
});

// Get equipment owned by a specific user
app.get('/api/equipment/user/:userId', authenticateToken, (req, res) => {
    const userId = req.params.userId;
    const sql = 'SELECT * FROM equipment WHERE owner_id = ?';
    db.all(sql, [userId], (err, rows) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json(rows);
    });
});

// Booking Routes
app.get('/api/bookings', authenticateToken, (req, res) => {
    const sql = 'SELECT * FROM bookings';
    db.all(sql, [], (err, rows) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json(rows);
    });
});

app.post('/api/bookings', authenticateToken, (req, res) => {
    const { equipment_id, renter_id, start_time, end_time, total_cost, contract_agreed } = req.body;
    
    if (!equipment_id || !renter_id || !start_time || !end_time || !total_cost) {
        return res.status(400).json({ error: "Missing required fields" });
    }

    if (!contract_agreed) {
        return res.status(403).json({ error: "You must agree to the Damage Liability Contract before booking." });
    }
    
    const checkSql = `
        SELECT * FROM bookings 
        WHERE equipment_id = ? 
        AND status != 'cancelled'
        AND start_time < ? 
        AND end_time > ?
    `;
    
    db.get(checkSql, [equipment_id, end_time, start_time], (err, row) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        if (row) {
            return res.status(409).json({ error: "Equipment is already booked during this time." });
        }
        
        const sql = 'INSERT INTO bookings (equipment_id, renter_id, start_time, end_time, total_cost, status, contract_agreed) VALUES (?, ?, ?, ?, ?, ?, ?)';
        db.run(sql, [equipment_id, renter_id, start_time, end_time, total_cost, 'pending', 1], function(err) {
            if (err) {
                 return res.status(500).json({ error: err.message });
            }
            res.status(201).json({
                id: this.lastID, equipment_id, renter_id, start_time, end_time, total_cost, status: 'pending', contract_agreed: true
            });
        });
    });
});

app.get('/api/bookings/:id', authenticateToken, (req, res) => {
    const bookingId = req.params.id;
    
    const sql = `
        SELECT b.*, e.name as equipment_name, e.image_url, u.name as renter_name 
        FROM bookings b 
        JOIN equipment e ON b.equipment_id = e.id 
        JOIN users u ON b.renter_id = u.id 
        WHERE b.id = ?
    `;
    
    db.get(sql, [bookingId], (err, row) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        if (!row) {
            return res.status(404).json({ error: "Booking not found" });
        }
        res.json(row);
    });
});

app.put('/api/bookings/:id', authenticateToken, (req, res) => {
    const { status } = req.body;
    const bookingId = req.params.id;
    
    if (!status) {
        return res.status(400).json({ error: "Status is required" });
    }
    
    const sql = 'UPDATE bookings SET status = ? WHERE id = ?';
    db.run(sql, [status, bookingId], function(err) {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        if (this.changes === 0) {
            return res.status(404).json({ error: "Booking not found" });
        }
        res.json({ message: "Booking updated successfully", status });
    });
});

app.delete('/api/bookings/:id', authenticateToken, (req, res) => {
    const bookingId = req.params.id;
    
    const sql = 'DELETE FROM bookings WHERE id = ?';
    db.run(sql, [bookingId], function(err) {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        if (this.changes === 0) {
            return res.status(404).json({ error: "Booking not found" });
        }
        res.json({ message: "Booking cancelled successfully" });
    });
});

app.get('/api/bookings/user/:userId', authenticateToken, (req, res) => {
    const userId = req.params.userId;
    // Get bookings where user is renter OR owner of equipment
    const sql = `
        SELECT b.*, e.name as equipment_name, e.image_url 
        FROM bookings b 
        JOIN equipment e ON b.equipment_id = e.id 
        WHERE b.renter_id = ? OR e.owner_id = ?
    `;
    
    db.all(sql, [userId, userId], (err, rows) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json(rows);
    });
});

// ============ REVIEWS & RATINGS ROUTES ============

// Get all reviews for an equipment
app.get('/api/reviews/equipment/:equipmentId', (req, res) => {
    const equipmentId = req.params.equipmentId;
    
    const sql = `
        SELECT r.*, u.name as reviewer_name 
        FROM reviews r 
        JOIN users u ON r.reviewer_id = u.id 
        WHERE r.equipment_id = ?
        ORDER BY r.created_at DESC
    `;
    
    db.all(sql, [equipmentId], (err, rows) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json(rows);
    });
});

// Get average rating for equipment
app.get('/api/reviews/equipment/:equipmentId/rating', (req, res) => {
    const equipmentId = req.params.equipmentId;
    
    const sql = `
        SELECT 
            AVG(rating) as average_rating,
            COUNT(*) as total_reviews
        FROM reviews 
        WHERE equipment_id = ?
    `;
    
    db.get(sql, [equipmentId], (err, row) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json({
            average_rating: row.average_rating || 0,
            total_reviews: row.total_reviews || 0
        });
    });
});

// Post a review (requires authentication)
app.post('/api/reviews', authenticateToken, (req, res) => {
    const { equipment_id, rating, comment } = req.body;
    const reviewer_id = req.user.id;
    
    if (!equipment_id || !rating) {
        return res.status(400).json({ error: "Equipment ID and rating are required" });
    }
    
    if (rating < 1 || rating > 5) {
        return res.status(400).json({ error: "Rating must be between 1 and 5" });
    }
    
    const sql = `
        INSERT INTO reviews (equipment_id, reviewer_id, rating, comment) 
        VALUES (?, ?, ?, ?)
    `;
    
    db.run(sql, [equipment_id, reviewer_id, rating, comment], function(err) {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.status(201).json({
            id: this.lastID,
            equipment_id,
            reviewer_id,
            rating,
            comment
        });
    });
});

// Update a review (requires authentication)
app.put('/api/reviews/:id', authenticateToken, (req, res) => {
    const reviewId = req.params.id;
    const { rating, comment } = req.body;
    const userId = req.user.id;
    
    if (!rating) {
        return res.status(400).json({ error: "Rating is required" });
    }
    
    if (rating < 1 || rating > 5) {
        return res.status(400).json({ error: "Rating must be between 1 and 5" });
    }
    
    // First check if the review belongs to the current user
    const checkSql = 'SELECT reviewer_id FROM reviews WHERE id = ?';
    db.get(checkSql, [reviewId], (err, row) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        if (!row) {
            return res.status(404).json({ error: "Review not found" });
        }
        if (row.reviewer_id !== userId) {
            return res.status(403).json({ error: "You can only edit your own reviews" });
        }
        
        const updateSql = 'UPDATE reviews SET rating = ?, comment = ? WHERE id = ?';
        db.run(updateSql, [rating, comment, reviewId], function(err) {
            if (err) {
                return res.status(500).json({ error: err.message });
            }
            res.json({ message: "Review updated successfully" });
        });
    });
});

// Delete a review (requires authentication)
app.delete('/api/reviews/:id', authenticateToken, (req, res) => {
    const reviewId = req.params.id;
    const userId = req.user.id;
    
    // First check if the review belongs to the current user
    const checkSql = 'SELECT reviewer_id FROM reviews WHERE id = ?';
    db.get(checkSql, [reviewId], (err, row) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        if (!row) {
            return res.status(404).json({ error: "Review not found" });
        }
        if (row.reviewer_id !== userId) {
            return res.status(403).json({ error: "You can only delete your own reviews" });
        }
        
        const deleteSql = 'DELETE FROM reviews WHERE id = ?';
        db.run(deleteSql, [reviewId], function(err) {
            if (err) {
                return res.status(500).json({ error: err.message });
            }
            res.json({ message: "Review deleted successfully" });
        });
    });
});

// ============ PAYMENT ROUTES (STRIPE) ============

// Create payment intent
app.post('/api/payments/create-intent', authenticateToken, (req, res) => {
    const { booking_id, amount } = req.body;
    
    if (!booking_id || !amount) {
        return res.status(400).json({ error: "Booking ID and amount are required" });
    }
    
    stripe_client.paymentIntents.create({
        amount: Math.round(amount * 100), // Convert to cents
        currency: 'usd',
        metadata: { booking_id }
    }).then(paymentIntent => {
        // Save payment record
        const sql = 'INSERT INTO payments (booking_id, amount, stripe_payment_id, status) VALUES (?, ?, ?, ?)';
        db.run(sql, [booking_id, amount, paymentIntent.id, 'pending'], function(err) {
            if (err) {
                return res.status(500).json({ error: err.message });
            }
            
            res.json({
                clientSecret: paymentIntent.client_secret,
                paymentIntentId: paymentIntent.id
            });
        });
    }).catch(err => {
        res.status(500).json({ error: err.message });
    });
});

// Confirm payment
app.post('/api/payments/confirm', authenticateToken, (req, res) => {
    const { payment_intent_id, booking_id } = req.body;
    
    stripe_client.paymentIntents.retrieve(payment_intent_id)
        .then(paymentIntent => {
            if (paymentIntent.status === 'succeeded') {
                // Update payment status
                const updateSql = 'UPDATE payments SET status = ? WHERE stripe_payment_id = ?';
                db.run(updateSql, ['completed', payment_intent_id], (err) => {
                    if (err) {
                        return res.status(500).json({ error: err.message });
                    }
                    
                    // Update booking status
                    const bookingSql = 'UPDATE bookings SET status = ? WHERE id = ?';
                    db.run(bookingSql, ['confirmed', booking_id], (err) => {
                        if (err) {
                            return res.status(500).json({ error: err.message });
                        }
                        
                        // Send confirmation email
                        sendEmail('user@example.com', 'Booking Confirmed', 
                            `<h1>Your booking has been confirmed!</h1><p>Check your dashboard for details.</p>`);
                        
                        res.json({ message: 'Payment confirmed and booking updated', status: 'completed' });
                    });
                });
            } else {
                res.status(400).json({ error: "Payment not confirmed" });
            }
        })
        .catch(err => {
            res.status(500).json({ error: err.message });
        });
});

// Get payment history
app.get('/api/payments/history', authenticateToken, (req, res) => {
    const userId = req.user.id;
    
    const sql = `
        SELECT p.*, b.start_time, b.end_time, e.name as equipment_name
        FROM payments p
        JOIN bookings b ON p.booking_id = b.id
        JOIN equipment e ON b.equipment_id = e.id
        WHERE b.renter_id = ?
        ORDER BY p.created_at DESC
    `;
    
    db.all(sql, [userId], (err, rows) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json(rows);
    });
});

// ============ IMAGE UPLOAD ROUTES ============

// Upload equipment image
app.post('/api/equipment/:id/upload-image', authenticateToken, upload.single('image'), (req, res) => {
    if (!req.file) {
        return res.status(400).json({ error: "No image file provided" });
    }
    
    const equipmentId = req.params.id;
    const imageUrl = `/uploads/${req.file.filename}`;
    
    // Update equipment with image URL
    const sql = 'UPDATE equipment SET image_url = ? WHERE id = ?';
    db.run(sql, [imageUrl, equipmentId], function(err) {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        
        res.json({
            message: "Image uploaded successfully",
            imageUrl
        });
    });
});

// Serve uploaded images
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// ============ EMAIL NOTIFICATION ROUTES ============

// Send booking confirmation email
app.post('/api/notifications/booking-confirmation', authenticateToken, (req, res) => {
    const { user_email, booking_id, equipment_name, start_time, end_time, total_cost } = req.body;
    
    const htmlContent = `
        <h2>Booking Confirmation</h2>
        <p><strong>Equipment:</strong> ${equipment_name}</p>
        <p><strong>Booking ID:</strong> ${booking_id}</p>
        <p><strong>Start Time:</strong> ${start_time}</p>
        <p><strong>End Time:</strong> ${end_time}</p>
        <p><strong>Total Cost:</strong> $${total_cost}</p>
        <p>Thank you for booking with AgriRent!</p>
    `;
    
    sendEmail(user_email, 'Booking Confirmation - AgriRent', htmlContent);
    res.json({ message: "Confirmation email sent" });
});

// Send review notification to equipment owner
app.post('/api/notifications/review-posted', authenticateToken, (req, res) => {
    const { owner_email, equipment_name, reviewer_name, rating, comment } = req.body;
    
    const htmlContent = `
        <h2>New Review for Your Equipment</h2>
        <p><strong>Equipment:</strong> ${equipment_name}</p>
        <p><strong>Reviewer:</strong> ${reviewer_name}</p>
        <p><strong>Rating:</strong> ${rating}/5 ⭐</p>
        <p><strong>Comment:</strong> ${comment || 'No comment'}</p>
        <p>Visit your dashboard to view all reviews!</p>
    `;
    
    sendEmail(owner_email, 'New Review Posted - AgriRent', htmlContent);
    res.json({ message: "Review notification sent" });
});


app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
