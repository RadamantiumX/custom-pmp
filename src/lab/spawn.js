import { spawn } from 'node:child_process'


const testSpawnFail = () =>{
    try{
 const cmdfailed = spawn('npx turbo ls',{
    stdio: ['overlapped', "pipe", 'pipe'],
    shell: true
  })

  cmdfailed.stdout.on("data", (data)=>{
    console.log(data)
  })

  cmdfailed.stderr.on("error", (error)=>{
    console.log(error)
  })
  cmdfailed.on('close', (code)=>{
    if(code !== 0){
        // console.log(`Error on process, exit with code: ${code}`)
        throw new Error()
    }
  })
//  process.on("uncaughtException", (err, origin)=>{
//     console.error('uncaught Exception', err)
//     process.exit(1)
//  })
  return
    }catch(error){
     console.log(error.message)
    }
 
}

testSpawnFail()