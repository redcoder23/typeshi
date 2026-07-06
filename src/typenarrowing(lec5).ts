/*instead of any we can use unknown but unknown is safer  */

function getchai(kind: string | number) {
  if (typeof kind === "string") {
    return `making ${kind} chai...`;
  }
  return `chai order:${kind}`;
}

/*if msg exists we use ? to check if it exists */
function servechai(msg?: string) {
  if (msg) {
    return `serving ${msg}`;
  }
  return `serving default masala chai`;
}
/*this is type narrowing as we use exhaustive checks that if msg exists then this if it doesnt then this */

function orderchai(size: number | "small" | "medium" | "large") {
  if (size == "small") {
    return `small cutting chai`;
  }
  if (size == "medium" || size == "large") return `make extra chai`;
  return `chai order ${size}`;
  // if(typeof size==='string')
  //     return `small cutting chai `
  // return `chai order ${size}`
}

class kulhad {
  serve() {
    return `serving kulhad chai `;
  }
}

class cutting {
  serve() {
    return `serving cutting chai `;
  }
}
/*here issue is that two classes return same functions */

function serve(chai: kulhad | cutting) {
  if (chai instanceof kulhad) return chai.serve();
}

type chaiorder = {
  type: string;
  sugar: number;
};

/*type exists only during compiling  
  here it just shows the structure if any obj is 
 */
/* 
typeof 10          // "number"
typeof "hello"     // "string"
typeof true        // "boolean"
typeof {}          // "object"
typeof []          // "object"
typeof null        // "object"  <-- weird JavaScript behavior

thats why we use typeof obj==="object" and obj!=null as  primitive cant have these values 
*/
function ischaiorder(obj: any): obj is chaiorder {
  return (
    typeof obj === "object" &&
    obj !== null &&
    typeof obj.type === "string" &&
    typeof obj.sugar === "number"
  );
}

function serveorder(item: chaiorder | string) {
  if (ischaiorder(item)) {
    return `serving ${item.type} chai with ${item.sugar} sugar`;
  }
  return `serving custom chai: ${item}`;
}
type masalachai = { type: "masala"; spicelevel: number };
type gingerchai = { type: "ginger"; amount: number };
type elaichichai = { type: "elaichi"; aroma: number };

type chai = masalachai | gingerchai | elaichichai;

function makechai(order: chai) {
  switch (order.type) {
    case "masala":
      return `masala chai`;
      break;
    case "elaichi":
      return `elaichi chai`;
      break;
    case "ginger":
      return `ginger chai`;
      break;
  }
}


function brew(order:masalachai | gingerchai) 
{ 
    /* 
    if spicelevel present in order that means 
     it's masalachai as its a property of masalachai 
    */
    if("spicelevel" in order) 
    {
    
    }
}
/*this is basically a  check if the arr provided is an array of strings  */
// function isstringarray(arr:unknown):arr is string[]
// { 
//     return ( 

//     )
// }