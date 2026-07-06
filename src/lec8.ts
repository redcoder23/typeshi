type chaiorder = {
  type: string;
  sugar: number;
  strong: boolean;
};
// function makechai(order:{type:string;sugar:number;strong:boolean})
//  {
//     console.log(order);
//  }

//  function servechai(order:{type:string;sugar:number;strong:boolean})
//  {
//     console.log(order);
//  }
/*here notice the parameter is repeated so we make a type so that readability increases */
function makechai(order: chaiorder) {
  console.log(order);
}

function servechai(order: chaiorder) {
  console.log(order);
}

// type tearecipe = {
//   water: number;
//   milk: number;
// };
interface tearecipe {
  water: number;
  milk: number;
}
/*interface doesnt need = sign class masalachai can implement both interface or type both no issues syntax 
is similar to type just it misses an equal "=" sign */
/*    
  class masalachai implements tearecipe{
  } 
  this shows masalachai incorrectly implements tearecipe because its like a contract that masalachai  
  will follow the type tearecipe so its missing water,milk 
*/
class masalachai implements tearecipe {
  water = 100;
  milk = 50;
}

/*  
type cupsize="small" |"large"; 
class chai implements cupsize 
{
    
}
here the issue is that cupsize isnt an object so thats why chai cant implement cupsize 
so we need to make either interface or object 
*/

// type cupsize="small" |"large";
/* to make this an interface we need to remove cupsize and make this into a variable */

interface cupsize {
  size: "small" | "large";
}
/*
to make the the object as an class we assign it inside a variable  
size:"small"|"large"="large"
means its assigned large initially 
or 
size:"small"|"large"="small"
means its assigned small initially  
*/
class chai implements cupsize {
  size: "small" | "large" = "large";
}

/*  
type response={ok:true} | {ok:false} 
class myres implements response { 
    ok:boolean="true";
}
    this doesnt work as classes cant be used to implement 
    union objects 
    type response={ok:true}| {ok:false};

    as a class defines one blueprint 
    ex: class chai{ 
    size="large"; 
    }
    all the objects created from chai looks the same 
    class shouldnt be like sometimes my object looks like this 
    and sometimes they look like that  

    thats what a union type means=> union means objects 
    can either be like this or that 

    type animal=
    { type:"dog"; bark:true} | 
    {type:"cat";meow:true}

    interface dog{
    type:"dog";
    bark:"true";
    }
    interface cat{ 
    type:"cat"; 
    meow:"true";
    }
    class dogimp implements dog{ 
    type:"dog"="dog";
    bark:"true"="true;"
    }

    class catimp implements cat{ 
    type:"cat"="cat"; 
    meow:"true"="true";
    }
*/
type teatype = "masala" | "ginger" | "lemon";
function orderchai(t: teatype) {
  console.log(t);
}

type basechai = { tealeaves: number };
type extra = { masala: number };
type masalachaa = basechai & extra;

const cup: masalachaa = {
  tealeaves: 2,
  masala: 1,
};
/*Here i need to give both the tealeaves and masala as well because cup is basically basechai&extra* so properties of both are  needed*/

type user = {
  username: string;
  bio?: string /*means bio can be present or not*/;
};

const u1: user = { username: "Hitesh" };
const u2: user = { username: "arun", bio: "hitesh.ai" };

type config = {
  readonly appname: string;
  version: number;
};

const cfg: config = {
  appname: "masterji",
  version: 1.0,
};
/* 
since its a readonly so  once value is assigned we cant change it
cfg.appname="chaicode"
*/
