function oddnumbertimmes(Arr) {
    let count = 0;
    for (let i = 0; i < Arr.length; i++) {
      for (let j = 0; j < Arr.length; j++) {
        if (Arr[i] ==Arr[j]) {
          count++;
        }
      }
      if (count % 2 ==1) {
        return Arr[i];
      }
    }
  }
  
  const arrays = [1, 2, 3, 4, 1, 2, 3, 4, 4];
  console.log(oddnumbertimmes(arrays));