const parallel_el = document.querySelectorAll<HTMLImageElement>(".parallax");

let xValue = 0,
    yValue = 0;

window.addEventListener("mousemove", (e: MouseEvent) => {
    xValue = e.clientX - window.innerWidth / 2;
    yValue = e.clientY - window.innerHeight / 2;

    parallel_el.forEach((el: HTMLImageElement) => {
        let speedx=el.dataset.speedx;
        el.style.transform = `translateX(calc(-50% + ${xValue*speedx}px)) translateY(calc(-50% + ${yValue}px))`;
    });

});