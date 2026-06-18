
document.addEventListener("DOMContentLoaded", (event) => {
  let main = document.querySelector('main');
  var table = document.querySelector('table').getElementsByTagName('tbody')[0];

 
 main.addEventListener("click",(event)=>{
   let row = table.insertRow();
      if(event.target.className ==="add"){
        row.insertCell(0).innerHTML=`<input type="submit">`;
        row.insertCell(1).innerHTML=` <input type="text">`;
        row.insertCell(2).innerHTML=` <input type="number">`;
        row.insertCell(3).innerHTML=` <input type="number">`;
        row.insertCell(4).innerHTML=` <input type="number">`;

       

        
        
      }
 })
  // button.addEventListener('click',(event)=>{
  //   tbody.appendChild(clone);
  
  // })

});