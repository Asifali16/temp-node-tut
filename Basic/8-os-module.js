const os = require('os')

const user = os.userInfo()
console.log(user);
//method return the system uptime in second
console.log(`the system uptime is ${os.uptime()} seconds`);
const currentOS = {
    name: os.type(),
    release: os.release(),
    totalMem: os.totalmem(),
    freeMem: os.freemem(),
}
console.log(currentOS);