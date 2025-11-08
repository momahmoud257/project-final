
let form = document.getElementById('myForm')




let nameValidation = (input)=>{

    let inputValue = input.value.trim()

        let reg = /^[A-Za-z]{3,20}$/
         if(!reg.test(inputValue)) handleError(input , "enter a valid name && at list 3 character")
        else handleError(input)

   


}

let handleError = (input , msg = "")=>{
    input.nextElementSibling.innerText = msg
}


let emailValidation = (input)=>{
    let inputValue = input.value
    let reg = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/

    if(!reg.test(inputValue)) handleError(input , "enter a valid email")
        else handleError(input)

}





let phoneValidation = (input)=>{
    let inputValue = input.value
    let reg =  /^(010|011|012|015)[0-9]{8}$/;


    console.log(reg.test(inputValue))
    if(!reg.test(inputValue)) handleError(input , "enter a valid Phone Number")
        else handleError(input)

}



form.addEventListener('input' , (e)=>{
  

    if(e.target.id == "firstName" || e.target.id == "lastName" ||  e.target.id == "displayName" || e.target.id == "designation"){
        nameValidation(e.target)
    }
    else if (e.target.id == 'email')
        emailValidation(e.target)
    else if (e.target.id == 'phone')
        phoneValidation(e.target)
})




