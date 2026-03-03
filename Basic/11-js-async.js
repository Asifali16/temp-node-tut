const {readFile, writeFile } = require('fs')
console.log(`start`)
readFile('./Basic/conten/first.txt','utf8',(err,result) => {
    if(err)
    {console.log(err)
        return 
    }
    const first = result
    readFile('./Basic/conten/second.txt','utf8',(err,result) => {
        if(err){
            console.log(err)
            return
        }
        const second= result
        writeFile(
            './Basic/conten/result-async.txt',
            `Here is the result : ${first}, ${second}`,
            (err,result) => {
                if(err) {
                    console.log(err)
                    return
                }
                console.log(`done with this task`)
            }
        )
    })
})
console.log('start new task')