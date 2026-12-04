const accountId = 144553
let accountEmail = "aayush@gmail.com"
var accountPassword = "123450"
accountCity = "delhi"

//accotId = 2 // not allowed

accountEmail = "ayush@gmail.com"
accountPassword = "lucky"
accountCity = "jaipur"



console.log(accountId);

/*
prefer not to use  var 
because of issue in block scope and functional scope
*/

console.table([accountId,accountEmail,accountPassword,accountCity])