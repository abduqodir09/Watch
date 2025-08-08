let a = document.querySelector('#box')
let b = document.querySelector('#bo')
let d = document.querySelector('#bor')








setInterval(() => {
    let clock = new Date()

    let hour = clock.getHours()

    let minute = clock.getMinutes()

    let secund = clock.getSeconds()

    a.innerHTML = hour

    b.innerHTML = minute

    d.innerHTML = secund
}, 1000)