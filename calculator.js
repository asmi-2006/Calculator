let string='';
let documentElement1 = document.body.querySelector('.js-result-display');
let documentElement2 = document.body.querySelector('.js-pre-calc');

function calculation(number)
{
  string+=number;
  display();
}

function display()
{
  documentElement1.innerHTML=string;
}

function result()
{
  documentElement2.innerHTML=string;
  string=eval(string);
  ans=string;
  documentElement1.innerHTML = string;
}

function radian()
{
  let buttonElement = documentElement1.innerHTML;
  buttonElement = parseInt(buttonElement);
  const rad = buttonElement*(3.14/180);
  documentElement2.innerHTML = `Rad(${buttonElement})`;
  documentElement1.innerHTML = rad.toString();
}

function degree()
{
  let buttonElement = documentElement1.innerHTML;
  buttonElement = parseInt(buttonElement);
  const deg = buttonElement*(180/3.14);
  documentElement2.innerHTML = `Deg(${buttonElement})`;
  documentElement1.innerHTML = deg.toString();
}

function clearDisplay()
{
  string='';
  documentElement1.innerHTML='0';
  documentElement2.innerHTML='0';
}

function factorial()
{
  let value = 1;
  let i;
  let buttonElement = documentElement1.innerHTML;
  buttonElement = parseInt(buttonElement);
  for (i=1;i<=buttonElement;i++)
  {
    value*=i;
  }
  documentElement2.innerHTML=`${buttonElement}!`;
  ans=value;
  string=value.toString();
  documentElement1.innerHTML=string;
}

function trig(val)
{

  let buttonElement = documentElement1.innerHTML;
  buttonElement = parseInt(buttonElement);
  if (val=='sin')
  {
    documentElement2.innerHTML=`sin(${buttonElement})`;
    buttonElement=Math.sin(buttonElement);
  }
  if (val=='cos')
  {
    documentElement2.innerHTML=`cos(${buttonElement})`;
    buttonElement=Math.cos(buttonElement);
  }
  if (val=='log')
  {
    documentElement2.innerHTML=`log(${buttonElement})`;
    buttonElement=Math.log10(buttonElement);
  }
  if (val=='ln')
  {
    documentElement2.innerHTML=`ln(${buttonElement})`;
    buttonElement=Math.log(buttonElement);
  }
  if (val=='tan')
  {
    documentElement2.innerHTML=`tan(${buttonElement})`;
    buttonElement=Math.tan(buttonElement);
  }
  if (val=='sec')
  {
    documentElement2.innerHTML=`sec(${buttonElement})`;
    buttonElement=1/(Math.cos(buttonElement));
  }
  if (val=='cosec')
  {
    documentElement2.innerHTML=`cosec(${buttonElement})`;
    buttonElement=1/(Math.sin(buttonElement));
  }
  if (val=='cot')
  {
    documentElement2.innerHTML=`cosec(${buttonElement})`;
    buttonElement=1/(Math.tan(buttonElement));
  }
  ans=buttonElement;
  string=buttonElement.toString();
  documentElement1.innerHTML=string;
}

function root()
{
  let buttonElement = documentElement1.innerHTML;
  buttonElement = parseInt(buttonElement);
  documentElement2.innerHTML=`√(${buttonElement})`;
  buttonElement=Math.sqrt(buttonElement);
  ans=buttonElement;
  string=buttonElement.toString();
  documentElement1.innerHTML=string;
}

function percent()
{
  let buttonElement = documentElement1.innerHTML;
  buttonElement = parseInt(buttonElement);
  documentElement2.innerHTML=`${buttonElement}%`;
  buttonElement=buttonElement/100;
  ans=buttonElement;
  string=buttonElement.toString();
  documentElement1.innerHTML=string;
}

function exp()
{
  let buttonElement = documentElement1.innerHTML;
  buttonElement = parseInt(buttonElement);
  documentElement2.innerHTML=`exp(${buttonElement})`;
  buttonElement=Math.exp(buttonElement);
  ans=buttonElement;
  string=buttonElement.toString();
  documentElement1.innerHTML=string;
}
