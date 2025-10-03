import { config } from '../config/config.js';
export class HttpClient {
    constructor(endpoint) {
        this.url = config.baseUrl + endpoint;
    }
    async get() {
        try {
            const response = await fetch(this.url);
            if (response.ok) {
                return await response.json();
            }
            else {
                throw new Error(`GET failed ${response.status} ${response.statusText}`);
            }
        }
        catch (error) {
            throw new Error(error);
        }
    }
    async put(body) {
        try {
            const response = await fetch(this.url, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(body),
            });
            if (response.ok) {
                return true;
            }
            else {
                throw new Error(`PUT failed ${response.status} ${response.statusText}`);
            }
        }
        catch (error) {
            throw new Error(error);
        }
    }
    async post(body) {
        try {
            const response = await fetch(this.url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(body),
            });
            if (response.ok) {
                return true;
            }
            else {
                throw new Error(`POST failed ${response.status} ${response.statusText}`);
            }
        }
        catch (error) {
            throw new Error(error);
        }
    }
}
