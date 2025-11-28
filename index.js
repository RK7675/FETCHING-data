
/**
 * DELETEALL 
 */

// fetch("http://localhost:5000/DATA")
// .then(res=> res.json())
// .then(data=>{
//     for(i=0;i<data.length;i++){
//      fetch(`http://localhost:5000/DATA/${data[i].id}`,{"method":"DELETE"}).then(res=>{
//         if(res.ok){console.log(res.status,res.statusText);
//         }
//         else{
//             console.log("didn't deleted");
            
//         }
//      }).catch(data=>console.log(data)
//      )
// }}).catch(err=>console.log(err)) 

/**
 * POSTALL 
 */

let obj=[
    {
        "id":1,
        "name":"john",
        "age":23
    },
    {
        "id":2,
        "name":"doe",
        "age":25
    },
    {
        "id":3,
        "name":"smith",
        "age":30
    }
]
let op = {
    method:"POST",
    headers:{
        "Content-Type":"application/json"
    },}
for(i=0;i<obj.length;i++){
    op.body=JSON.stringify(obj[i])
        fetch("http://localhost:5000/DATA",op).then(res=>{
            if(res.ok){
                console.log(res.status,res.statusText);
            }
            else{
                console.log("data not inserted");
            }
    }).catch(err=>console.log(err))}