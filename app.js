function openCart() {
    let modal = document.getElementById('modal')
    modal.style.display === 'none' ? modal.style.display === 'block' : modal.style.display === 'none'
}
let srchinput = document.getElementById('srchinput')
let srccardlist = document.getElementById('srccardlist')
let data = [
    { title: "Sole Elegance", image: "https://readymadeui.com/images/product9.webp", price: 10 },
    { title: "Urban Sneakers", image: "https://readymadeui.com/images/product10.webp", price: 12 },
    { title: "Velvet Boots", image: "https://readymadeui.com/images/product11.webp", price: 14 },
    { title: "Summit Hiking", image: "https://readymadeui.com/images/product12.webp", price: 12 },
    { title: "Zenith Glow", image: "https://readymadeui.com/images/product13.webp", price: 15 },
    { title: "Echo Elegance", image: "https://readymadeui.com/images/product14.webp", price: 16 },
    { title: "Pumps", image: "https://readymadeui.com/images/product15.webp", price: 12 },
    { title: "Blaze Burst", image: "https://readymadeui.com/images/product10.webp", price: 11 }
]
srchinput.addEventListener('input', (e) => {
    axtar(e.target.value)

    e.target.value === ''
        ? srccardlist.style.display = 'none'
        : srccardlist.style.display = 'block'
})
function axtar(val) {
    const keyword = val.toLowerCase()

    const result = data.filter(item =>
        item.title.toLowerCase().startsWith(keyword)
    )
    renderSearch(result)
}
function renderSearch(arr) {
    srccardlist.innerHTML = arr.map(item => `
        <div class="flex items-center gap-3 p-2 border-b">
            <img src="${item.image}" class="w-16 h-16 object-cover">
            <div>
                <h4>${item.title}</h4>
                <p>${item.price}$</p>
            </div>
        </div>
    `)
}