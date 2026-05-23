const write = (id, value) => document.getElementById(id).textContent = value;
const message = err => `Ошибка: ${err.message || err}`;

axios.get('https://vk.com')
    .then(({ status, data }) => write('vk-result', `Статус: ${status}\nДлина ответа: ${data.length} символов`))
    .catch(err => write('vk-result', message(err)));

axios.get('https://json.geoiplookup.io/')
    .then(({ data }) => write('geo-result', JSON.stringify(data, null, 2)))
    .catch(err => write('geo-result', message(err)));
