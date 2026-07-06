/*typescript always infers  means it knows the types without  */

const chai = {
  name: "masala chai",
  price: 20,
  ishot: true,
};

/* 
     name:string; 
    price:number; 
    ishot:boolean
 */

let tea: {
  name: string;
  price: number;
  ishot: boolean;
};

tea = {
  name: "gingertea",
  price: 25,
  ishot: true,
};

type tea = {
  name: string;
  price: number;
  ingredient: string[];
};

const adrakcha: tea = {
  name: "adrak chai",
  price: 25,
  ingredient: ["ginger", "tea leaves"],
};

/*duck typing */
/*if it looks like a duck,swims like a duck ,quacks like a duck,then it's a duck*/

type cup = { size: string };
let smallcup: cup = { size: "200ml" };

let bigcup={size:"500ml",material:"steel"}

smallcup=bigcup;
/*
smallcup needs only size of string type but bigcup has size and material as well so when we do 
smallcup=bigcup as well then no issue because we are already giving it size as well as material so
no problem 
*/

type brew={brewtime:number}; 
const coffee={brewtime:5,beans:"africa"};
const chaibrew:brew=coffee;
/*............duck typing ends here........... */

type user={ 
    username:string;
    password:String
}

const u:user={ 
    username:"chaicode",
    password:"123"
}


type item={name:string,quantity:number};
type address={street:string,pin:number};
type order={ 
    id:string; 
    items:item[];
    Address:address;
}

/*here items is a type of item and Adress is a type of item address */
type chai={ 
    name:string;
    price:number;
    ishot:boolean
}

const updatedchai=(updates:Partial<chai>)=>{ 
    console.log("updating chai with",updates);
}

updatedchai({price:25});
updatedchai({ishot:false});
updatedchai({});
/* 
 the issue here is that only price or ishot is sent so we can make empty classes as well it makes 
 every property optional   
 this allows us to skip some properties of type chai as well
  */

 type chaiorder={ 
    name?:string; 
    quantity?:number;
 }
 const placeorder=(order:Required<chaiorder>)=>{ 
    console.log(order);
 }

/*we need to pass both the quantities as its required*/  
//  placeorder({}); 
placeorder({ 
    name:"masala chai",
    quantity:2
 })

 type chaa={ 
    name:String;
    price:number;
    ishot:boolean;
    ingredient:string[]
 }

 /* means that out of chaa we only pick name and price */
 type basicchaiinfo=Pick<chaa,"name"|"price">;

 const chaiinfo:basicchaiinfo={ 
    name:"lemontea",
    price:30
 }

 type  chainew={ 
    name:String;
    price:number;
    ishot:boolean;
    secretingredient:string;
 }

 type publicchai= Omit<chainew,"secretingredient">;
