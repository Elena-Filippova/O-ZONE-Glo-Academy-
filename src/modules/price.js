import getData from './getData.js'
import renderGoods from './renderGoods.js'
import { priceFilter } from './filters.js'

const price = () => {
  const minInput = document.getElementById('min')
    const maxInput = document.getElementById('max')

    const filterHandler = () => {
        getData().then((data) => {
            renderGoods(priceFilter(data, minInput.value, maxInput.value))
        })
    }

    minInput.addEventListener('input', filterHandler)
    maxInput.addEventListener('input', filterHandler)
}

export default price