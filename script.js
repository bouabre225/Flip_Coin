document.addEventListener('DOMContentLoaded', () => {

    const btn = document.querySelector('.btn')
    const img1 = document.getElementById('heads')
    const img2 = document.getElementById('tails')

    btn.addEventListener('click', (e) => {
        console.log("Button clicked")
        e.preventDefault()
        const result = Math.random() < 0.5 ? "heads" : "Tails"

        if (result === "heads") {
            img1.style.display = "block"
            img2.style.display = "none"
        } else {
            img1.style.display = "none"
            img2.style.display = "block"
        }
        
        const mot = document.getElementById('result')
        mot.textContent = result

    }) 

})