const bcrypt = require('bcrypt');

async function createAdminHash() {
    const password = 'admin123';
    const hash = await bcrypt.hash(password, 10);
    console.log('Password:', password);
    console.log('Hash:', hash);
    console.log('\nSQL para crear usuario:');
    console.log(`INSERT INTO users (name, email, password_hash, role) VALUES ('Admin Test', 'admin@test.com', '${hash}', 'ADMIN');`);
}

createAdminHash();
