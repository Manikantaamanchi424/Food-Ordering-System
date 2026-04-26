import axios from "axios";

const API_URL = "http://localhost:8080/api/payment";

export const makePayment = async (paymentData) => {
    return await axios.post(API_URL, paymentData);
};