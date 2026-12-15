
const bcrypt = require('bcrypt');
const db = require('./database/db');

async function createAdmin() {
    const name = process.env.ADMIN_NAME;
    const email = process.env.ADMIN_EMAIL;
    const password = process.env.ADMIN_PASSWORD;

    if (!name || !email || !password) {
        console.log('Please provide admin details first.');
        process.exitCode = 1;
        return;
    }

    if (password.length < 8) {
        console.log('Admin password must be at least 8 characters.');
        process.exitCode = 1;
        return;
    }

    const existingUser = db.prepare(
        'SELECT user_id FROM users WHERE email = ?'
    ).get(email);

    if (existingUser) {
        console.log('This email already exists. Choose another email.');
        process.exitCode = 1;
        return;
    }

    const passwordHash = await bcrypt.hash(password, 10);

    db.prepare(`
        INSERT INTO users (name, email, password_hash, role)
        VALUES (?, ?, ?, 'admin')
    `).run(name, email, passwordHash);

    console.log('Admin account created successfully!');
}

createAdmin()
    .catch(error => {
        console.error('Error creating admin:', error);
        process.exitCode = 1;
    })
    .finally(() => {
        db.close();
    });
