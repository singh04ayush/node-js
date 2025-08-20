
const amount = 1

if(amount > 10){
    console.log("large")
} else if(amount < 10){
    console.log("small")
} else {
    console.log("equal")
}


console.log(`hey it is my first node app`)


console.log(__dirname)
console.log(__filename)

setInterval(()=>{
    console.log("Hello World");
}, 1000);


const {jhon, peter, sayhi} = require("./names")

sayhi(jhon)
sayhi(peter)




















 built in modules

const os = require('os')
const user  = os.userInfo()
console.log(user);

const time = os.uptime()
console.log(`the system is running for ${time}`);


const currentOS = {
    type: os.type(),
    release: os.release(),
    totalMemory: os.totalmem(),
    freeMemory: os.freemem()
// }
console.log(currentOS);









const path = require('path')
console.log(path.sep)

const filePath = path.join('/test1', 'test2', 'text.txt')
console.log(filePath);

const base = path.basename(filePath)
console.log(base);

const absolute = path.resolve(__dirname, 'test1', 'test2', 'text.txt')
console.log(absolute);









synchronous file reading
const {readFileSync, writeFileSync} = require('fs')

const first = readFileSync('./test1/test2/text.txt', 'utf8')
console.log(first);

writeFileSync('./test1/test2/check.txt', 'hello world')

const second = readFileSync('./test1/test2/check.txt', 'utf8')
console.log(second);     







asynchronous file reading
const {readFile, writeFile} = require('fs')

readFile('./test1/test2/third.txt', 'utf8', (err, res) => {
    if(err){
        console.log(err);
        return
    }
    const third = res
    readFile('./test1/test2/fourth.txt', 'utf8', (err, res) => {
        if(err){
            console.log(err);
            return
        }
        const fourth = res
        writeFile('./test1/test2/result.txt', `third: ${third} fourth: ${fourth}`, 'utf8', (err, res) => {
            if(err){
                console.log(err);
                return
            }
        })

        readFile('./test1/test2/result.txt', 'utf8', (err, res) => {
            if(err){
                console.log(err);
                return
            }
            const result = res
            console.log(result);
        })
    })

})

upper one is the famous callback hell    








