let button=document.getElementsByClassName("button");
let input=document.getElementsByClassName("input")[0];
function addinput(button)
{
  input.value += button;
}
function clearinput()
{
    input.value="";
}
function evaluatenumbers()
{
     let result =eval(input.value);
     console.log(result);
     input.value=result;
}
function delinput()
{
    input.value=input.value.slice(0,-1)
}
