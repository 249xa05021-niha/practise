function wop()
{
  document.getElementById("demo").innerHTML="Hellooo !";
}

function wp(a,b)
{
  document.getElementById("demo").innerHTML=a+b;
}

function sq(a)
{
  return a*a;
}
function ret()
{
 let r=sq(5);
 document.getElementById("demo").innerHTML=r;
}

let any=function()
{
  document.getElementById("demo").innerHTML="Welcome !!!";
}

let arr=()=>
{
  document.getElementById("demo").innerHTML = "Arrow Function";
};


function display()
{
    document.getElementById("demo").innerHTML = "Hello Niharika";
}

function mainFunction(callback)
{
    callback();
}

mainFunction(display);





