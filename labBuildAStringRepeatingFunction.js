function repeatStringNumTimes(str, num) {
    let final = "";
    
    if(num <= 0){
      return "";
    }else {
      for(let i=1; i <= num; i++) {
        final = final + str;
      }
    }
    return final;
  }
  
  console.log(repeatStringNumTimes("*", 3));