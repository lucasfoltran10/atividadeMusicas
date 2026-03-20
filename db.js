require('dotenv').config();
const{Pool} = require('pg')

const config={
    user:process.env.PG_MUSIC,
    host:process.env.PG_HOST,
    database:process.env.PG_DATABASE,
    password:process.env.PG_PASSWORD,
    port:process.env.PG_PORT
};

const pool = new Pool(config);

pool.on('error', (err, musicas)=>{
    console.error("erro inesperado na musica do Pool", err);
});

module.exports = pool