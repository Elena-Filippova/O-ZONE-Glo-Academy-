const getData = () => {
  return fetch('https://ozon-test-8095e-default-rtdb.firebaseio.com/goods.json')
    .then(response => response.json())
    .then(json => console.log(json))
}

export default getData