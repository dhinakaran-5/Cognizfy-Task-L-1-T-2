const clrbtn =document.getElementById('btnclr')
clrbtn.addEventListener('click',()=>{
     const randomcolor ="#" + Math.floor(Math.random()*16777215).toString(16)
     clrbtn.style.backgroundColor=randomcolor
     if(randomcolor==="#ffffff"){
        clrbtn.style.color="black"
     }
     
     
  
})



window.onload=function () {
    const now= new Date()
    const hour = now.getHours()
    let greetings=""

    if (hour>=5 && hour <12){
        greetings="Good Morning !"
    }else if(hour>=12 && hour<18){
        greetings="Good Afternoon !"
    }else if(hour>=18 && hour<21){
        greetings="Good Evening !"
    }
        else{
            greetings="Good Night !"

        }


    alert(greetings)    
}



const operation =function (symbol){

    let firstnumber=Number(document.getElementById("first").value )
    let secondnumber=Number(document.getElementById("second").value )
    let resultelement=document.getElementById("result")
    let warning =document.getElementById("warn")
    
    let ans=""
    if (firstnumber==0 || secondnumber==0 ){
        warn.innerHTML="Please Enter a Valid Credintials"
         resultelement.innerHTML=""
    }
    else{
        
        warn.innerHTML=""
       
        if(symbol==="+"){
            ans=(firstnumber+secondnumber)
         }else if(symbol==="-"){
            ans=(firstnumber-secondnumber)
         }
         else if(symbol==="/"){
            if (secondnumber!==0){
                ans=(firstnumber/secondnumber)
            }
            else{
                ans="Can't divide by zero"
            }
            
         }else if(symbol==="%"){
              ans=(firstnumber%secondnumber)
         }
         else {
            ans=(firstnumber*secondnumber)

 

         }
            
         
        
    resultelement.innerHTML=ans
    
    }

    document.getElementById("first").value=""
    document.getElementById("second").value=""




}

const add =function(){
    operation("+")
    
    
}


const sub =function(){
    operation("-")
    
}

const mul =function(){
    operation("*")
    
}

const div =function(){
    operation("/")
    
}

const rem =function(){
    operation("%")
    
}

