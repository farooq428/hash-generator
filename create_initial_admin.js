// create_initial_admin.js
import bcrypt from 'bcrypt';
import pool from './db.js'; // Import the default export (the pool)

// ⚠️ PASTE THE HASH STRING YOU GENERATED IN STEP 1 HERE
const HASHED_PASSWORD = '$2b$10$suU4o0VDd6tSC95Bmv61jOdgJW3esWuG7NivlIhrWCKMYlfUfRwXm'; // REPLACE THIS EXAMPLE HASH

const name = 'Admin';
const roleId = 1; 
const email = 'admin@easycare.com';

async function createAdminUser() {
    const query = `
        INSERT INTO Employee (Name, Role_ID, Email, Password)
        VALUES (?, ?, ?, ?);
    `;

    try {
        // Use pool.query() with await and the parameters
        const [results] = await pool.query(query, [name, roleId, email, HASHED_PASSWORD]);
        
        console.log('✅ Initial admin user created successfully.');
        console.log(`   Email: ${email}`);
        console.log(`   Rows Affected: ${results.affectedRows}`);
        
    } catch (err) {
        console.error('❌ Error inserting admin user:', err.message);
    } finally {
        // Since we are using a connection pool, we generally don't close it 
        // after every query. But for a standalone setup script, it's good practice
        // to end the process after the operation is complete.
        // pool.end() is used to close all connections in the pool.
        pool.end(); 
    }
}

createAdminUser();