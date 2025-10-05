function countdown() {
    var nowdate = new Date();
    var ramzandate = new Date("17 February 2026");

    var msdiff = ramzandate.getTime() - nowdate.getTime(); // correct order

    // elements
    var mon = document.getElementById("months");
    var dayEl = document.getElementById("days");
    var hourEl = document.getElementById("hours");
    var minsEl = document.getElementById("minutes");
    var secEl = document.getElementById("seconds");

    // calculations
    var totalSeconds = Math.floor(msdiff / 1000);
    var months = Math.floor(totalSeconds / (60 * 60 * 24 * 30));
    var days = Math.floor((totalSeconds % (60 * 60 * 24 * 30)) / (60 * 60 * 24));
    var hours = Math.floor((totalSeconds % (60 * 60 * 24)) / (60 * 60));
    var minutes = Math.floor((totalSeconds % (60 * 60)) / 60);
    var seconds = Math.floor(totalSeconds % 60);

    // show in page
    mon.innerHTML = months;
    dayEl.innerHTML = days;
    hourEl.innerHTML = hours;
    minsEl.innerHTML = minutes;
    secEl.innerHTML = seconds;
}

// har second update karne ke liye:
setInterval(countdown, 1000);
