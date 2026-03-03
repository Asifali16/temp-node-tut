 const { readFileSync, writeFileSync } = require('fs')
 const first = readFileSync('./basic/conten/first.txt','utf8')
 const second = readFileSync('./basic/conten/second.txt','utf8')

 console.log(first, second)
 writeFileSync(
    './basic/conten/result-sync.txt',
    `here is the result : ${first}, ${second}`,
    { flag: 'a'}
 )