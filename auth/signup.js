 let warningDiv=document.getElementById("error-warnings")


let arr=[
    {
        id:"phone",
        event:"change",
        express:/[0-9]{10}/,
        condition:false,
        warning:"the Phone number should be of 10 digit"
    }
    ,{
        id:"password",
        event:"change",
        express:/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
        condition:false,
        warning:"password should contain capital, small alphabets, digits and special character with min-length 8"
    }
    ,{
        id:"confirm_password",
        event:"change",
        condition:document.getElementById("password"),
        warning:"confirm Password Should be Same as Password"
    }
    
    
]
let verified=false;

arr.forEach(
        v=>{let element=document.getElementById(v.id)
element.addEventListener("change",(e)=>{
    console.log(e.target.value);
    let reg=v.express;

let condition=(v.express!=undefined)
?reg.test(e.target.value):
v.condition.value==e.target.value;
console.log(condition);




    
    verified=condition;
    if(!condition)
{
    warningDiv.innerText = v.warning;
}
else
{
    warningDiv.innerText = "";
}
    
    
})
        }
    )

    let form = document.getElementById("submitForm")
    form.onsubmit=(e)=>{
        e.preventDefault();
        console.dir(e.target);
        let [username,email,phone,password]=[
            e.target[0].value,
             e.target[1].value,
              e.target[2].value,
               e.target[3].value,
        ]

        let target={username,password,phone,email}
        console.log(target);
        if(verified){
            response=fetch("http://localhost:3000/users",
                {
                    method:"POST",
                    headers:{"Content-Type":"application/json"}
                    ,body:JSON.stringify(target)
                }

            )
        }
        
    }



    