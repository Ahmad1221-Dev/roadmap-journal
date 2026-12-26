// export const orders = [
//   { id: 1, product: 'Kurta', category: 'Clothing', qty: 2, pricePkr: 3500, city: 'Lahore', date: '2026-01-04' },
//   { id: 2, product: 'Shalwar Kameez', category: 'Clothing', qty: 1, pricePkr: 5200, city: 'Karachi', date: '2026-01-09' },
//   { id: 3, product: 'Power Bank', category: 'Electronics', qty: 3, pricePkr: 2800, city: 'Islamabad', date: '2026-01-15' },
//   { id: 4, product: 'Kurta', category: 'Clothing', qty: 1, pricePkr: 3500, city: 'Karachi', date: '2026-02-02' },
//   { id: 5, product: 'Earbuds', category: 'Electronics', qty: 2, pricePkr: 4500, city: 'Lahore', date: '2026-02-11' },
//   { id: 6, product: 'Backpack', category: 'Accessories', qty: 4, pricePkr: 2200, city: 'Islamabad', date: '2026-02-20' }
// ];

const products = [
    {
        product: 'Kurta',
        category: 'Clothing',
        pricePkr: 3500,
    },
    {
        product: 'Shalwar Kameez',
        category: 'Clothing',
        pricePkr: 5200,
    },
    {
        product: 'Power Bank',
        category: 'Electronics',
        pricePkr: 2800,
    },
    {
        product: 'Earbuds',
        category: 'Electronics',
        pricePkr: 4500,
    },
    {
        product: 'Backpack',
        category: 'Accessories',
        pricePkr: 2200,
    },
]
const cities = ['Lahore', 'Karachi', 'Islamabad'];
function pickRandom(arr) {
    let randomIndex = Math.floor(Math.random() * arr.length);
    return arr[randomIndex];
}
function randomDate(){
    let start = (new Date(2024, 0, 1)).getTime();
    let end = (new Date(2026, 0, 1)).getTime();
    return new Date(Math.floor(Math.random() * (end - start) + start)).toISOString().split('T')[0];

}


const storeSales = Array.from(
    {length:200},
    (item, i) => {
        let picked = pickRandom(products);
        return {
            'id' : i+1,
            ...picked,
            'city' : pickRandom(cities),
            'qty' : Math.floor(Math.random()*10) + 1,
            'date' : randomDate(),
        }
    }
)