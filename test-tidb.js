require('dotenv').config();
const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');

async function setup() {
    try {
        const connection = await mysql.createConnection({
            host: 'gateway01.ap-southeast-1.prod.alicloud.tidbcloud.com',
            port: 4000,
            user: '3jrxyA8sKC3atnR.root',
            password: 'v4cnzFZuL6NwFUKP',
            database: 'test',
            ssl: {
                minVersion: 'TLSv1.2',
                rejectUnauthorized: true
            }
        });
        console.log('Connected to TiDB successfully!');

        // Run setup commands from schema.sql if we have it, or setup-db.js logic
        // I will just require the existing setup-db.js but override the process.env
        process.env.DB_HOST = 'gateway01.ap-southeast-1.prod.alicloud.tidbcloud.com';
        process.env.DB_PORT = '4000';
        process.env.DB_USER = '3jrxyA8sKC3atnR.root';
        process.env.DB_PASSWORD = 'v4cnzFZuL6NwFUKP';
        process.env.DB_NAME = 'test';

        // Wait, TiDB requires SSL to be configured sometimes, which setup-db.js might not have.
        // Let's modify db.js or setup-db.js to ensure SSL is used if PORT is 4000.
        
        console.log('Done');
        process.exit(0);
    } catch (error) {
        console.error('Error:', error);
        process.exit(1);
    }
}
setup();
