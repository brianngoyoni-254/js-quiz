//compare 3 variables,and return one with the greatest value
function largest(a, b, c){
if(a>=b && a>= c){
    return a;
}else if(
    b>=a && b>= c
){
    return b;
}else{
    return c;
}
}
console.log (largest(2,3,4));