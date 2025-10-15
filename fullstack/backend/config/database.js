 import { Sequelize } from 'sequelize';
 const db = new Sequelize('mern_db', 'sarah', 'Charlieychan', {
 host: 'localhost',
 dialect: 'mysql'
 });
 export default db;