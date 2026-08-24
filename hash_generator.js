// hash_generator.js (Temporary)
import bcrypt from 'bcrypt';

const password = 'admin123';
const saltRounds = 10;

// Since 'bcrypt' doesn't use promises by default, we'll keep the callback
bcrypt.hash(password, saltRounds, function(err, hash) {
    if (err) throw err;
    console.log("Generated Hashed Password (COPY THIS):");
    console.log(hash); 
});