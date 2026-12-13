const axios = require('axios');
const { PHONE_NUMBER_ID, ACCESS_TOKEN } = require('../config/env');
const WHATSAPP_API_URL = `https://graph.facebook.com/v22.0/${PHONE_NUMBER_ID}/messages`;
exports.sendMessage = async (payload) => {
    return axios.post(WHATSAPP_API_URL, payload, {
        headers: {
            Authorization: `Bearer ${ACCESS_TOKEN}`,
            'Content-Type': 'application/json'
        }
    });
};
