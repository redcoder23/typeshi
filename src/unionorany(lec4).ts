/*this is union*/
let subs: number | string;

let apirequeststatus: "pending" | "success" | "error" = "pending";
/* 
apirequeststatus:'done'
it can be only 3 values like pending,success,error
*/

let airlineseat: "aisle" | "middle" | "window" = "middle";

{
  const orders = ["12", "20", "28", "42"];
  /*
here the type of currentorder is any which is bad because if its any we can assign anything to it
ex: currentorder=42  so that is an issue
*/
  let currentorder;

  for (let order of orders) {
    if (order == "28") {
      currentorder = order;
      break;
    }
  }
  /*here the data type of current order is either string or undefined as the default type of currentorder 
is any */
  console.log(currentorder);
}

/*so here basically we need to write currentorder as string */

{
  let currentorder: string|undefined;
  const orders = ["42", "28", "12", "20"];
  for (let order of orders) {
    if (order === '28') {
      currentorder = order;
      break
    }
  }
  console.log(currentorder);
  /*here it gives issue variable current order is being assigned before being used  so we need
   to annotate that currentorder can be string|any to avoid any */
}
