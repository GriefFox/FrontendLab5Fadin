const axios = require('axios');

const env = process.env.APP_ENV || 'unknown';
const urls = {
    vk: process.env.VK_URL || 'https://vk.com',
    geo: process.env.GEO_URL || 'https://json.geoiplookup.io/'
};

console.log(`=== Конфигурация: ${env} ===`);

axios.get(urls.vk)
    .then(({ status, data }) => {
        console.log(`GET ${urls.vk} -> статус:`, status, '| длина:', data.length);
    })
    .catch(err => {
        console.log(`GET ${urls.vk} -> ошибка:`, err.message);
    });

axios.get(urls.geo)
    .then(({ status, data }) => {
        console.log(`GET ${urls.geo} -> статус:`, status);
        console.log(JSON.stringify(data, null, 2));
    })
    .catch(err => {
        console.log(`GET ${urls.geo} -> ошибка:`, err.message);
    });
