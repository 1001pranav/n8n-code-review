function x(a,b){
        if(a){
            if(b){
                if(a === b){
                        console.log("ok")
                } else {
                        console.log("not ok")
                }
            } else {
                    console.log("b missing")
            }
        } else {
                if(b){
                        console.log("a missing")
                } else {
                        console.log("both missing")
                }
        }
}

function doAllStuff(u){
let z = {n:u.name, a:u.age, id:u.i};
            for(let i=0;i<10;i++){
            for(let j=0;j<5;j++){
            for(let k=0;k<3;k++){
                            console.log("Processing user "+z.n)
            }
            }
            }
            return z
}

async function gubid(q){
        return await db.users.findOne({id:q})
}
 