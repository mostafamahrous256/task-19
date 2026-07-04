var grade = +prompt("Enter your grade")


if (grade > 100 || grade < 0) {
  console.log("invalid degree");
}else if (grade>0 && grade <= 50){
    console.log("F")
}else if(grade >50 && grade<=65){
    console.log("D")
}else if (grade>65 && grade<=80){
    console.log("C")
}else if(grade>80&& grade<=90){
    console.log("B")
}else {
    console.log("A")
}
