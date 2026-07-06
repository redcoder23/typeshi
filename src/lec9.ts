/* this is just type assertion,type unknown,type never in js */

let response: any = "42";
/*
let numericlength:number=response.length  
with response we donot get suggestion of the function because here we are doing type assertion forcefully
although .length works but like we donot get the .length suggestion  
*/
let numericlength: number = (response as string).length;
/* here "as " keyword does is forcefully asserts that response is a string */

type book = {
  name: string;
};

let bookstring = '{"name":"who moved my cheese"}';
let bookobject = JSON.parse(
  bookstring
) as book; /* as does is forcefully asserts that response is a strign*/
console.log(bookobject.name);

const inputelement = document.getElementById(
  "username"
) as HTMLInputElement; /*this is also assertion */

/*   
 here the issue is since its type any so it will keep on changing hence we cant use toUpperCase over
 here but any doesnt show the error it shows will running the code where as unknown throws while in vs code

 let value:any 
 value=[1,2,3]
 value=2.5
 value.toUpperCase()  

 let newvalue:unknown 
 newvalue=[1,2,3]
 newvalue=2.5
 newvalue.toUpperCase(); 

 */
let newvalue: unknown;
newvalue = [1, 2, 3];
newvalue = 2.5;
if (typeof newvalue === "string") newvalue.toUpperCase();

try {
} catch (error) {
  /* we dont know if error will have a message part so thats why  console.log(error.message) throws
    issue so thats why we check if error is instanceof Error*/
  if (error instanceof Error) {
    console.log(error.message);
  }
}

/*forceful assertion */
const data: unknown = "chai aur code";
const strdata: string = data as string;

type role = "admin" | "user"|"superadmin";

/*void means either  we dont return the data type or we dont care */
function redirectbasedonrole(Role: role): void {
  if (Role === "admin") {
    console.log("redirecting to admin dashboard");
    return;
  }
  if(Role==="user") 
  {
    console.log("redirecting to user dashboard"); 
    return ;
  }
  Role;
}

/*here Role is superadmin all the 2 roles are used so superadmin is remaining but what if 
we exhausted all the roles like 
 
type role:"admin" |"user"
function redirectbasedonerole(Role:role):void 
{ 
  if(role=="admin") 
   {  
    } 

    if(role="user") 
    {
    } 

    role -> here when we hover we will find that the role is never because we have covered all the cases
    that could happen so the case remaining is never 
}

*/
/*this function doesnt return anything  */
// function neverreturnanything():never{

// }