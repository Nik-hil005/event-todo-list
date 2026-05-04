const form = document.querySelector("#form")
const eventCards = document.querySelector(".event_cards")
const clearAll = document.querySelector("#clearAll")
const addSample = document.querySelector("#addSample")


form.addEventListener('submit', (e) => {
    e.preventDefault()

    const card = document.createElement('div')
    card.innerHTML = `
    <div class="event_card">
    <h3>${eventTitle.value}</h3>
    <p>${eventDate.value}</p>
    <button>${category.value}</button>
    <p>${description.value}</p>
    <button class="deletebtn">X</button>
    </div>
    `

    eventCards.appendChild(card)


    const dltButton = card.querySelector(".deletebtn");
    dltButton.addEventListener("click", () => {
        card.remove();
    })

    form.reset();
})

clearAll.addEventListener("click", () => {
    eventCards.innerHTML = ""
})

addSample.addEventListener("click", () => {

    const samples = [
        {
            title: "Tech Conference",
            date: "2026-03-10",
            category: "Conference",
            description: "Annual tech event."
        },
        {
            title: "Frontend Workshop",
            date: "2026-04-15",
            category: "Workshop",
            description: "Learn HTML, CSS & JS."
        }
    ]

    samples.forEach(event => {

        const card = document.createElement('div')

        card.innerHTML = `
        <div class="event_card">
            <h3>${event.title}</h3>
            <p>${event.date}</p>
            <button>${event.category}</button>
            <p>${event.description}</p>
            <button class="deletebtn">x</button>
        </div>
        `

        eventCards.appendChild(card)

        const dltButton = card.querySelector(".deletebtn")
        dltButton.addEventListener("click", () => {
            card.remove()
        })

    })

})


const keyDisplay = document.querySelector("#keyPressed")

document.addEventListener("keydown", (e) => {
    keyDisplay.textContent = e.key
})