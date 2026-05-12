// 1
function compare (ber) {
  if ( ber - 2 === 0){
    return "musbat";
  }  else{
    return "manfiy";
  }
}
 console.log(compare (1));
  console.log(compare (2));





  // 3
function teskariSonlar(n) {
    let result = [];
    for (let i = n; i >= 1; i--) {
        result.push(i);
    }
    return result;
}
console.log(teskariSonlar(5));  // [5, 4, 3, 2, 1]

// 14

// 15
function bahoNatija(baho) {
    if (baho >= 90) {
        return "A";
    } else if (baho >= 75) {
        return "B";
    } else if (baho >= 60) {
        return "C";
    } else {
        return "F";
    }
}
console.log(bahoNatija(95));  // A
console.log(bahoNatija(80));  // B
console.log(bahoNatija(65));  // C
console.log(bahoNatija(50));  // F 

// 16
function xonaliSon(son) {
    return son.toString().length;
}
console.log(xonaliSon(12345));  // 5
console.log(xonaliSon(7));      // 1

// 17
function kvadratlarChiq(n) {
    let result = [];
    for (let i = 1; i <= n; i++) {
        result.push(i * i);
    }
    return result;
}
console.log(kvadratlarChiq(5));  // [1, 4, 9, 16, 25]


// 18
function uchVabeshgaBolunadimi(son) {
    if (son % 3 === 0 && son % 5 === 0) {
        return "Son 3 va 5 ga bo'linadi";
    } else {
        return "Son 3 va 5 ga bo'linmaydi";
    }
}
console.log(uchVabeshgaBolunadimi(15));  // Son 3 va 5 ga bo'linadi
console.log(uchVabeshgaBolunadimi(9));   // Son 3 va 5 ga bo'linmaydi 


// 19

// 20
function sonlarOrasidagi(son1, son2) {
    let result = [];
    let min = Math.min(son1, son2);
    let max = Math.max(son1, son2);
    for (let i = min + 1; i < max; i++) {
        result.push(i);
    }
    return result;
}
console.log(sonlarOrasidagi(3, 8));  // [4, 5, 6, 7]