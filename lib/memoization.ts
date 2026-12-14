// import {cache} from "react";

// export const getUser=cache(async(id:number)=>{
//     console.log("DATABASE QUERY:",id);

//     return {
//         id,
//         name:"John Doe"
//     }
// });



export const getUser=async(id:number)=>{
    console.log("DATABASE QUERY:",id);
    "use cache"
    return {
        id,
        name:"John Doe"
    }
};