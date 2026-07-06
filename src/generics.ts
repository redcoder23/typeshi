function wrapinarray<t>(item: t): t[] {
  return [item];
}
/*definition says <t> is data type and if we pass item of same type t then it returns array of same
datatype */

wrapinarray("masala");
wrapinarray(42);
wrapinarray({ flavour: "ginger" });

/* output:
   [ 'welcome' ]
   [ 42 ]
   [ { flavor: 'ginger' } ]  
*/

function pair<A, B>(a: A, b: B): [A, B] {
  return [a, b];
}

pair("masala", "test");
pair("masala", 20);
pair("masala", { flavor: "ginger" });

interface box<t> {
  content: t;
}

const stringbox: box<string> = {
  content: "value",
};

const numbox: box<number> = {
  content: 10,
};

/*basically whatever is the required data type of string and number same will be returned  else returns
error 
partial,omit,pick support generic 
*/

/*used for building apis,axios form handling  */

interface apipromise<t> {
  status: number;
  data: t;
}

const res: apipromise<{ flavor: string }> = {
  status: 200,
  data: { flavor: "masala" },
};

/*In [TypeScript, generics are used to create reusable, flexible code components that work  
with multiple data types while maintaining absolute type safety](0.5.2, 0.5.7). Instead of locking a 
function, interface, or class into a single data type, generics let you pass types as parameters. */

/*basically generics does is help a code component to work with multiple data types instead of just
getting fixed on a single data type  
ex:  
class x<t>(item:t):t[] 
{  
  return [item];
}
*/ 