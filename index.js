let turn = 'o';
let total=0;
const winner = [
  [0,1,2], [3,4,5], [6,7,8],     // rows
  [0,3,6], [1,4,7], [2,5,8],     // columns
  [0,4,8], [2,4,6]               // diagonals
];

let block_arr = new Array(9).fill('E');
function cheakwinner() {
  for (let [i, j, k] of winner) {
    if (block_arr[i] !== 'E' && block_arr[i] === block_arr[j] && block_arr[j] === block_arr[k]) {
      return true;
    }
  }
  return false;
}
// cdcndsnc

const printer= (event)=>{
  const element = event.target;
  const index = parseInt(element.id);

  // prevent playing in already filled cell
  if (block_arr[index] !== 'E') return;
  total++;
  element.innerHTML = turn;
  block_arr[index] = turn;

  if (cheakwinner()) {
    document.getElementById('winn').innerHTML = `Winner is ${turn}`;
    return;
    block.removeEventListener('click',printer);
  }
   if (total === 9) {
    document.getElementById('winn').innerHTML = "Match is draw";
    return;
  }

  turn = (turn === 'o') ? 'x' : 'o';
}
const block = document.querySelector('#block');

block.addEventListener('click',printer);


 const reset=document.getElementById('res')
reset.addEventListener('click',()=>{
   
   const cell=document.getElementsByClassName('cell');
   Array.from(cell).forEach((value)=>{
    value.innerHTML="";
   })
   turn='o'
   
  total=0;
   block_arr=new Array(9).fill("E");
   document.getElementById('winn').innerHTML = ``;
})
