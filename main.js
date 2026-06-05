const canvas = document.getElementById('juego_camvas'); // 
const contx = canvas.getContext('2d');
const info_div = document.getElementById("info");
let pos_player_x = 0;
const pos_player_y = 20;
contx.fillStyle = "rgb(121,12,12)";

function animar(timestamp){
  pos_player_x = Math.floor(timestamp/700)*100;
  contx.clearRect(0,0,canvas.width,canvas.height);
  contx.fillRect(pos_player_x,pos_player_y,100,100);
  if ( timestamp < 2500){
    requestAnimationFrame(animar);
  }
  info_div.textContent = pos_player_x;
}
requestAnimationFrame(animar);
