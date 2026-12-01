// TODO: this works... used it
const diffArr = [[ '--save-dev', 'nodemon' ],['--optional-dev', 'nodemon'], ['--save-prod', "react"]]
const equalArr = [[ '--save-dev', 'nodemon' ],['--save-dev', 'nodemon'], ['--save-dev', "react"]]

const compareArray = (testArr) => {
  const evArr = []
  testArr.map((item)=>{
    evArr.push(item[0])
  })
  const reduceArr = evArr.every(item=> item === evArr[0])

  return reduceArr
}

console.log(compareArray(diffArr))