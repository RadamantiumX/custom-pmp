import { testingGroup } from "./grouped.js";


const mainFunctions = async() =>{
    const { checkBoxInquier, confirmProcess } = await testingGroup()

    if(confirmProcess){
        
        console.log(checkBoxInquier)
        return
    }
    return
}

mainFunctions()