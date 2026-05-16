let express = require('express');
let path = require('path');
let fs = require('fs');
let bodyParser = require('body-parser');
let { Pool } = require('pg');
let app = express();

app.use(bodyParser.urlencoded({
    extended: true
}));
app.use(bodyParser.json());

// PostgreSQL connection pool
let pool = new Pool({
    user: process.env.POSTGRES_USER || 'postgres',
    password: process.env.POSTGRES_PASSWORD || 'password',
    host: process.env.POSTGRES_HOST || 'localhost',
    port: process.env.POSTGRES_PORT || 5432,
    database: process.env.POSTGRES_DB || 'mydb'
});

// Initialize database table on startup
pool.query(`
  CREATE TABLE IF NOT EXISTS users (
    userid INT PRIMARY KEY,
    name VARCHAR(255),
    email VARCHAR(255),
    data JSONB
  );
`, (err) =>
{
    if (err)
    {
        console.error('Error creating table:', err);
    } else
    {
        console.log('Users table ready');
    }
});

app.get('/', function (req, res)
{
    res.sendFile(path.join(__dirname, "index.html"));
});

app.get('/profile-picture', function (req, res)
{
    let img = fs.readFileSync(path.join(__dirname, "images/profile-1.jpg"));
    res.writeHead(200, { 'Content-Type': 'image/jpg' });
    res.end(img, 'binary');
});

app.post('/update-profile', function (req, res)
{
    let userObj = req.body || {};
    let userid = parseInt(userObj.userid) || 1;

    // INSERT OR UPDATE (UPSERT)
    let query = `
    INSERT INTO users (userid, name, email, data) 
    VALUES ($1, $2, $3, $4)
    ON CONFLICT (userid) 
    DO UPDATE SET name = $2, email = $3, data = $4;
  `;

    // pass the object directly for JSONB column (pg will serialize)
    let values = [ userid, userObj.name || null, userObj.email || null, userObj ];

    pool.query(query, values, (err, result) =>
    {
        if (err)
        {
            console.error('Error updating profile:', err);
            return res.status(500).send({ error: 'Failed to update profile' });
        }
        res.send(userObj);
    });
});

app.get('/get-profile/:userid', function (req, res)
{
    let userid = parseInt(req.params.userid) || 1;
    let query = 'SELECT * FROM users WHERE userid = $1;';

    pool.query(query, [ userid ], (err, result) =>
    {
        if (err)
        {
            console.error('Error fetching profile:', err);
            return res.status(500).send({ error: 'Failed to fetch profile' });
        }

        if (result.rows.length === 0)
        {
            return res.send({});
        }

        let user = result.rows[ 0 ];
        // user.data may already be an object (pg returns parsed JSON), handle both cases
        let data = {};
        if (user.data)
        {
            if (typeof user.data === 'string')
            {
                try
                {
                    data = JSON.parse(user.data);
                } catch (e)
                {
                    console.warn('Failed to parse JSON data from DB, returning raw data');
                    data = { raw: user.data };
                }
            } else
            {
                data = user.data;
            }
        }

        res.send(Object.assign({ userid: user.userid, name: user.name, email: user.email }, data));
    });
});

// Original endpoint for backward compatibility
app.get('/get-profile', function (req, res)
{
    res.redirect('/get-profile/1');
});

app.listen(3000, function ()
{
    console.log("app listening on port 3000!");
});