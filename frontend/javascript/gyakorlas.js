
document.addEventListener('DOMContentLoaded',()=>{
    getcsapi('api/gettxt')
    .then((data)=>{
        console.log(data.result);
    })
    .catch((error)=>{
        console.log("+dfdfsd"+error)
    })

});
const getcsapi = async(url)=>{
    try{
        const response = await fetch(url);
        if(!response.ok){
            throw new Error(`GETR hiba: ${response.status} ${response.statusText}`)
        }
        return response.json();
    }catch(error){
        throw new Error(`Hipa tortent: ${error.message}`)
    }
}
const postcsapi=async(url,data)=>{
    try{
        const response = await fetch(url,{
            method:'POST',
            headers:('Constent-Type','application/json'),
            body:data
        });
        if(!response.ok){
            throw new Error(`post hiba: ${response.status} ${response.statusText}` )
        }
    }catch(error){
        throw new Error( `hipa ${error.message}`)
    }
}