const form=document.querySelector("form")
const result=document.querySelector(".results")
form.addEventListener("submit",function(e){
  e.preventDefault()
  const height=parseInt(document.querySelector("#height").value)
  console.log(height)
  const weight=parseInt(document.querySelector("#weight").value)
  console.log(weight);

  if(isNaN(height) || height==="" ||height<1)
    alert("Please Enter a valid Height")
 else if(isNaN(weight) || weight==="" ||weight<1)
    alert("Please Enter a valid weight")
else {
  const bmi=(weight/((height*height)/10000)).toFixed(2)  
  if(bmi<18.8)
    result.innerHTML=`<h3> Your Are Under Weight:${bmi}</h3>`
  else if(bmi>18.6 && bmi<24.9 )
      result.innerHTML=`<h3> Your Are in Normal Range:${bmi}</h3>`
    else
      result.innerHTML=`<h3> Your Are Over Weight:${bmi}</h3>`
}
})