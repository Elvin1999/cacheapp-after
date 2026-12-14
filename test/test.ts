//function level cache

import { cacheLife, cacheTag, revalidatePath, revalidateTag, updateTag } from "next/cache";


// async function getProducts(){
//     "use cache"
//     const response=await fetch(
//         "https://dummyjson.com/products"
//     );

//     if(!response.ok){
//         throw new Error("Products request failed");
//     }

//     return response.json();
// }



// async function getProduct(id:number){

//     "use cache"

//     // cacheLife("minutes");

//     // cacheLife({
//     //     stale:30,
//     //     revalidate:65,
//     //     expire:300
//     // })

    

//     return {
//         id,
//         generatedAt:new Date().toISOString();
//     }
// }

// await getProduct(1);
// await getProduct(2);
// await getProduct(1);


// async function getProducts(){
//     "use cache"

//     cacheLife("hours");

//     cacheTag("products");

//     const response=await fetch(
//         "https://dummyjson.com/products"
//     );

//     if(!response.ok){
//         throw new Error("Products request failed");
//     }

//     return response.json();
// }


async function getProduct(id:number){
    "use cache"

    cacheLife("hours");

    cacheTag("products",`product-${id}`);

    // revalidatePath("/products");
    //revalidateTag("products","max");
    // revalidateTag("product-"+id,"max");

    updateTag("products");

    const response=await fetch(
        "https://dummyjson.com/products/"+id
    );

    if(!response.ok){
        throw new Error("Products request failed");
    }

    return response.json();
}