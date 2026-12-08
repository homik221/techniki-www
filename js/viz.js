let dane = [12, 30, 7, 22, 15];
let wybrane = [];
function szkic(p) {
    let wysokosc = 300;
    let kontener;
    p.setup = function () {
        kontener = document.getElementById('wykres');
        p.createCanvas(kontener.clientWidth, wysokosc);
    };
    p.draw = function () {
        p.background(220);
        let maxDane = Math.max(...dane);
        let odstepy = p.width / dane.length;
        for (let i = 0; i < dane.length; i++) {
            let x = p.map(dane[i], 0, maxDane, 0, p.height - 40);
            let y = p.height - x;
            if (wybrane.includes(i)){
                p.fill(255,0,0);
            }
            else{
                p.fill(255,255,255)
            }
            p.rect(i * odstepy, y, odstepy - 10, x);
            p.fill(0);
            p.text(dane[i], i * odstepy, y - 5);
        }
    };
    p.mousePressed=function(){
        let maxDane = Math.max(...dane);
        let odstepy = p.width / dane.length;
        for (let i = 0; i < dane.length; i++) {
            let x = p.map(dane[i], 0, maxDane, 0, p.height - 40);
            let y = p.height - x;
            let lewa =i*odstepy;
            let prawa=lewa + odstepy - 10
            if(p.mouseX>=lewa&&p.mouseX<=prawa&&p.mouseY>=y&&p.mouseY<=p.height){
            if(wybrane.includes(i)){
                wybrane.splice(wybrane.indexOf(i),1)
            }
            else{
                wybrane.push(i);
            }

            }
        }
    }
    p.windowResized = function () {
        p.resizeCanvas(kontener.clientWidth, wysokosc);
    };
}
new p5(szkic, 'wykres');
document.getElementById('str7').addEventListener('submit', function(event) {
    event.preventDefault();

    let pole = document.getElementById('liczba');
    let liczba1 = pole.valueAsNumber;

    if (!Number.isFinite(liczba1)||liczba1<0) {
        return;
    }

    dane.push(liczba1);
    if(dane.length>7){
        dane.shift();
            for(let i=0;i<wybrane.length;i++){
        wybrane[i]-=1;
        if(wybrane[i]==-1){
        wybrane.splice(i,1)
        i--
        }
    }
    }
    pole.value = '';
});