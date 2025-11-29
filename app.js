// task 1 

var arr = [1,2,3,6,8,6,2,9,5,1,8,4]
var count = 0 ; 

for(var i=0 ; i < arr.length ; i++){

    if(arr[i]%2==0){

        count++
    }
}
console.log(count)




// task 2

var ratingArr = [5, 4, 5, 3, 5, 4, 2] ; 

var ratingCount = 0 

for(var i = 0 ; i< ratingArr.length ; i++ ){

    if(ratingArr[i]==5){

        ratingCount++
    }
}

console.log ("5-stars ratings = "+ ratingCount)






// task 3 

var tempArr = [98.4, 101.1, 99.0, 102.5, 100.1]

for(i=0 ; i < tempArr.length ; i++){

    if(tempArr[i] >100.4){
        console.log("Fever at " + tempArr[i])
    }
    else{
        console.log("normal at " + tempArr[i])

    }
}

// task 4 


var arr1 = [2,3,4,5,3,7,7,2,1,2]

for(var i = 0 ; i <arr1.length ; i++){

  for(var j = i+1; j<arr1.length ; j++){

    if(arr1[i] == arr1[j]){

        arr1.splice(j,1)
        j--
    }
  }
}
console.log(arr1)