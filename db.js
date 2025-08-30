var mysql = require('mysql');
var con = mysql.createConnection({
    host:"sql12.freesqldatabase.com",
    user:"sql12796682",
    password:"cYEzRyw8Wg",
    database:"sql12796682",
    port: 3306
}
);
con.connect(function(err){
    if (err) throw err;
    console.log("Connected to FreeSQLDatabase!");
});