import { plus_btn,minus_btn,m_btn,d_btn,natija,num1,num2,qoshish,ayirish,kopaytirish,bolish } from "./utils.js";
plus_btn.addEventListener("click",()=>{
     qoshish(num1.value, num2.value)
     natija.innerHTML = qoshish(Number(num1.value,),Number(num2.value)); }
    
    );

minus_btn.addEventListener("click", ()=>{
     ayirish(Number(num1.value,),Number(num2.value));
       natija.innerHTML = ayirish(Number(num1.value,),Number(num2.value)); }

)

m_btn.addEventListener("click", ()=>{
     kopaytirish(Number(num1.value,),Number(num2.value));
  natija.innerHTML = kopaytirish(Number(num1.value,),Number(num2.value)); }
)

d_btn.addEventListener("click", ()=>{
     bolish(Number(num1.value,),Number(num2.value));
  natija.innerHTML = bolish(Number(num1.value,),Number(num2.value)); }
)
