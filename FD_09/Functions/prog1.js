function checkNum(n){
     if(n==0){
    console.log("Your Number is Zero: "+n);
    return n;
}
else if((n%2)==0){
    console.log("Your number is Even: "+n);
    return n;
}
else if((n%2)==1){
    console.log("Your Number is Odd: "+n);
    return n;
}


}

let number=5;
checkNum(number);