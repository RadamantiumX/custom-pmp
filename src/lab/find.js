// TODO: this works... used it
const diffArr = [[ '--save-dev', 'nodemon' ],['--optional-dev', 'nodemon'], ['--save-prod', "react"]]
const equalArr = [[ '--save-dev', 'nodemon' ],['--save-dev', 'nodemon'], ['--save-dev', "react"]]
const veryEqualArrOpts = [[ '--save-dev', 'nodemon' ],['--save-dev', 'nodemon'], ['--save-dev', "react"],[ '--save-dev', 'nodemon' ],['--save-dev', 'nodemon'], ['--save-dev', "react"],[ '--save-dev', 'nodemon' ],['--save-dev', 'nodemon'], ['--save-dev', "react"]]
const veryDiffArrWs = [ [ 'api', 'nodemon' ], ["client", "nodemon"], ["client", 'react'], ["api", "cors"], ["client", "tsup"], ["api", "react"], ["docs", "inquirer"] ]
const veryEqualArrWs = [ [ 'api', 'nodemon' ], ["api", "nodemon"], ["api", 'react'], ["api", "cors"]]
const empty = []

// const compareArray = (testArrOpts, testArrWs) => {
//   const evArrOpts = []
//   const evArrWs = []
//   testArrOpts.map((item)=>{
//     evArrOpts.push(item[0])
//   })
//   testArrWs.map((item)=>{
//     evArrWs.push(item[0])
//   })
//   const reduceArrOpts = evArrOpts.every(item=> item === evArrOpts[0])
//   const reduceArrWs = evArrWs.every(items=> items === evArrWs[0])
  
//   return reduceArrOpts && reduceArrWs
// }

const compareArraySingle = (testArr) => {
  const evArr = []
  
  testArr.map((item)=>{
    evArr.push(item[0])
  })
 
  const reduceArr = evArr.every(item=> item === evArr[0])
  
  
  return reduceArr
}

const wsArr = compareArraySingle(veryEqualArrWs)
const optsArr = compareArraySingle(veryEqualArrOpts)

if(wsArr && optsArr){
  console.log('All be true')
}else{
  console.log('All false')
}

// console.log(compareArray(veryEqualArrOpts, veryEqualArrWs))