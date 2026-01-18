let startButton = document.getElementById('start');
let stopButton = document.getElementById('stop');
let resetButton = document.getElementById('reset');
let hour = 0;
let minute = 0;
let second = 0;
let count = 0;
let timer = false;

startButton.addEventListener('click', function () {
    timer = true;
    stopWatch();
});

stopButton.addEventListener('click', function () {
    timer = false;
});

resetButton.addEventListener('click', function () {
    timer = false;
    hour = 0;
    minute = 0;
    second = 0;
    count = 0;
    document.getElementById('hour').innerHTML = '00';
    document.getElementById('minute').innerHTML = '00';
    document.getElementById('second').innerHTML = '00';
    document.getElementById('count').innerHTML = '00';
});

function stopWatch() {
    if (timer) {
        count++;
        if (count === 100) {
            second++;
            count = 0;
        }
        if (second === 60) {
            minute++;
            second = 0;
        }
        if (minute === 60) {
            hour++;
            minute = 0;
            second = 0;
        }

        let hrString = hour;
        let minString = minute;
        let secString = second;
        let msString = count;
        if (hour < 10) { hrString = '0' + hrString; }
        if (minute < 10) { minString = '0' + minString; }
        if (second < 10) { secString = '0' + secString; }
        if (count < 10) { msString = '0' + msString; }

        document.getElementById('hour').innerHTML = hrString;
        document.getElementById('minute').innerHTML = minString;
        document.getElementById('second').innerHTML = secString;
        document.getElementById('count').innerHTML = msString;
        setTimeout(stopWatch, 10);
    }
}
