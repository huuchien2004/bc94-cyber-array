let listNumber = [];
function addNumber() {
  const numberInput = document.getElementById("numberInput").value * 1;
  listNumber.push(numberInput);
  console.log(listNumber);
  const arrayDisplay = document.getElementById("arrayDisplay");
  arrayDisplay.innerHTML = listNumber;
}

function tongSoDuong() {
  let total = 0;
  for (let i = 0; i < listNumber.length; i++) {
    if (listNumber[i] > 0) {
      total += listNumber[i];
    }
  }
  let rs = `Tổng các số dương trong mảng: ${total}`;
  document.getElementById("result").innerHTML = rs;
}

function demSoDuong() {
  let count = 0;
  for (let i = 0; i < listNumber.length; i++) {
    if (listNumber[i] > 0) {
      count++;
    }
  }
  let rs = `Có: ${count} số dương trong mảng`;
  document.getElementById("result").innerHTML = rs;
}

function timSoNhoNhat() {
  let min = listNumber[0];
  for (let i = 1; i < listNumber.length; i++) {
    if (listNumber[i] < min) {
      min = listNumber[i];
    }
  }
  let rs = `Số nhỏ nhất trong mảng là: ${min}`;
  document.getElementById("result").innerHTML = rs;
}

function timSoDuongNhoNhat() {
  let min = Infinity;
  for (let i = 0; i < listNumber.length; i++) {
    if (listNumber[i] > 0 && listNumber[i] < min) {
      min = listNumber[i];
    }
  }
  if (min !== Infinity) {
    let rs = `Số dương nhỏ nhất trong mảng là: ${min}`;
    document.getElementById("result").innerHTML = rs;
  } else {
    rs = `Trong mảng không có số dương!`;
    document.getElementById("result").innerHTML = rs;
  }
}

function timSoChanCuoi() {
  soChan = -1;
  for (let i = 0; i < listNumber.length; i++) {
    if (listNumber[i] % 2 === 0) {
      soChan = listNumber[i];
    }
  }
  if (soChan !== -1) {
    let rs = `Số chẵn cuối cùng trong mảng là: ${soChan}`;
    document.getElementById("result").innerHTML = rs;
  }else{
    document.getElementById("result").innerHTML = soChan;
  }
}

function doiCho(){
    const index1 = document.getElementById("index1").value * 1;
    const index2 = document.getElementById("index2").value * 1;

    let temp = listNumber[index1];
    listNumber[index1] = listNumber[index2];
    listNumber[index2] = temp;
    document.getElementById("result").innerHTML = listNumber;
}

function sapXepTangDan(){
  let n = listNumber.length;
  let sortList = [...listNumber];
  for(let i = 0; i < n - 1; i++){
    for(let j = 0; j < n - 1 - i; j++){
      if(sortList[j] > sortList[j + 1]){
        let temp = sortList[j];
        sortList[j] = sortList[j + 1];
        sortList[j + 1] = temp;
      }
    }
  }
  document.getElementById("result").innerHTML = sortList;
}

function isPrime(num){
  if (!Number.isInteger(num)) return false;
  if(num <= 1) return false;
  for(let i = 2; i <= Math.sqrt(num); i++){
    if(num % i === 0){
      return false;
    }
  }
  return true;
}

function timSoNguyenToDauTien(){
  const firstPrime = listNumber.find(isPrime);

  document.getElementById("result").innerHTML = firstPrime ?? -1;
}

function demSoNguyen(){
  let soNguyen = listNumber.filter(Number.isInteger).length;
  let rs = `Có ${soNguyen} số nguyên`
  document.getElementById("result").innerHTML = rs;
}

function soSanhAmDuong(){
  let soDuong = 0;
  let soAm = 0;
  let rs = "";
  for(let i = 0; i < listNumber.length; i++){
    if(listNumber[i] > 0){
      soDuong++;
    }else{
      soAm++;
    }
  }
  if(soDuong > soAm){
     rs = `Số dương nhiều hơn số âm`;
  }else if( soAm === soDuong){
    rs = `Số dương bằng số âm`;
  }else{
    rs = `Số âm lớn hơn số dương`;
  }
  document.getElementById("result").innerHTML = rs;
}