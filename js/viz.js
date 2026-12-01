let dane = [12, 30, 7, 22, 15];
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
            p.rect(i * odstepy, y, odstepy - 10, x);
            p.text(dane[i], i * odstepy, y - 5);
        }
    };
    p.windowResized = function () {
        p.resizeCanvas(kontener.clientWidth, wysokosc);
    };
}
new p5(szkic, 'wykres');
document.getElementById('str7').addEventListener('submit', function(event) {
    event.preventDefault();

    let pole = document.getElementById('liczba');
    let liczba1 = pole.valueAsNumber;

    if (!Number.isFinite(liczba1)) {
        return;
    }

    dane.push(liczba1);
    if(dane.length>7){
        dane.shift();
    }
    pole.value = '';
});