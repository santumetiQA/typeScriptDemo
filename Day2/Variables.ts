function varScope()
{
    if(true)
    {
        var msg = " Hello Var";
        console.log(msg);
    }
    console.log(msg);
}
varScope();

//Example2 let and const (block scope)
function blockScope()
{
    if(true)
    {
        let msg1 = "Hello block"
    }
}