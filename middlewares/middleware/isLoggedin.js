



export function isLoggedin(){
    const status = Boolean(localStorage.getItem("authorization"));
    console.log(status);
    if(!status)
    {
        setTimeout(()=>{
            let str =window.location.href
            if(str!='http://localhost:5500/auth/login.html' )
            {
                window.location.href="http://localhost:5500/auth/login.html"
            }
        },3000)
        return false;
    }
    return true ;
}