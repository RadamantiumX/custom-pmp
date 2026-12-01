import {  checkbox, input, confirm } from "@inquirer/prompts";

export const testingGroup = async () => {
   const inputPkg = await input({
    message: 'Enter package manager',
})

const checkBoxInquier = await checkbox({
    message: 'Select any choices here',
    choices: [
        {
            name: 'Client workspace',
            value: 'client'
        },
        {
            name: 'Api workspace',
            value: 'api'
        }
    ]
})

const confirmProcess = await confirm({
    message: 'Confirm the process?'
})

return { checkBoxInquier, confirmProcess }

}