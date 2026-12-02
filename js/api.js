import { API_URL } from "./config.js";

export async function getMember() {
    const response = await fetch(API_URL+'/members')
    console.log(response.json());
}

getMember();