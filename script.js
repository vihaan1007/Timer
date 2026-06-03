/*
alert("Hello");
alert("To a timer");
*/
let buttons = document.querySelectorAll("button");
let time = document.querySelector("#time");
let stop = document.querySelector("#sp");

let state = "down";
let st = 0;
let mt = 0;
let ht = 0;
let td = "0:0:0";
let t;

getTD = (s) => {
    let tdd = s;

    ht = Math.floor(tdd / 3600);
    tdd -= (3600 * ht);

    mt = Math.floor(tdd / 60);
    tdd -= (60 * mt);

    st = tdd;

    td = `${ht}:${mt}:${st}`;
    time.innerHTML = td;
};

getS = () => {
    return ((mt * 60) + (ht * 3600) + st);
};

buttons.forEach((b) => {
    b.addEventListener("click", (e) => {
        let pB = e.target.dataset.button;
        let ts = getS();

        if (pB == "pa") {
            ts += 60;
            getTD(ts);
        } else if (pB == "ma") {
            ts -= 60;
            getTD(Math.max(0, ts));
        } else if (pB == "pb") {
            ts += 15;
            getTD(ts);
        } else if (pB == "mb") {
            ts -= 15;
            getTD(Math.max(0, ts));
        } else if (pB == "pc") {
            ts += 30;
            getTD(ts);
        } else if (pB == "mc") {
            ts -= 30;
            getTD(Math.max(0, ts));
        } else if (pB == "p") {
            ts++;
            getTD(ts);
        } else if (pB == "m") {
            ts--;
            getTD(Math.max(0, ts));
        } else if (pB == "st") {
            clearInterval(t);

            if (state == "down") {
                t = setInterval(() => {
                    ts = getS();

                    if (ts <= 0) {
                        clearInterval(t);
                        return;
                    }

                    ts--;
                    getTD(ts);
                }, 1000);
                stop.addEventListener("click", () => {
                    clearInterval(t);
                });
            } else if(state == "up") {
                tu = setInterval(() => {    

                    ts = getS();

                    ts++
                    getTD(ts);
                }, 1000);
                stop.addEventListener("click", () => {
                    clearInterval(tu);
                });
            };
        } else if (pB == "u") {
            state = "up";
        } else if (pB == "d") {
            state = "down";
        }
    });
});

