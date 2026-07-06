/*interface and generics in ts */

interface chai { 
    flavor:string
    price:number
    milk?:boolean
}

const masala:chai={ 
   flavor:"masala",
   price:30
}

interface shop{ 
    readonly id:number
    name:string
}
const s:shop={ 
    id:1,
    name:'chaicodecafe'
}
/*this is read only so cant be changed*/ 
// s.id=2

/* interface only describes the structure but cannot make the objects but sometimes also defines the 
structure of the function*/
interface discountcalculator{ 
  (price:number):number
}

const apply50:discountcalculator=(p)=>p*0.5;
/*benefit of this is that we can define the contract for many such functions which seem to have similar
contracts as a result  this allows reusability instead of using  */ 


interface teamachine{ 
    start():void; 
    stop():void
}

const machine:teamachine={ 
  start() 
  {
    console.log("start");
  },
  stop() 
  {
    console.log("stop");
  }
}

/*here interface can be used to describe object that contains the methods */


interface chairatings{ 
    [flavor:string]:number
}