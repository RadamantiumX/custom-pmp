import z, { ZodError } from 'zod'

const valueObject = {
    name:'Edward',
    hoobie: "bike",
    
}

const StrictObj = z.strictObject({
    name: z.string(),
    hoobie: z.string(),
    age: z.number({message:'Missing this value'})
})




const formatting  = () =>{
    try{
        const pass = StrictObj.parse(valueObject)
        if(pass){
            console.log('Nice Object')
        }else{
            throw new Error()
        }
    }catch(error){
       if(error instanceof ZodError){
          console.log('Zod Error...', error.issues[0].message)
       }
    }
}

formatting()