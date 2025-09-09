import axiosLib from 'axios';
import { logDebug } from './logger.js';
class AxiosWrapper {
    instance;
    githubApiKey;
    constructor() {
        this.instance = axiosLib.create({
            timeout: 10000,
            headers: {
                'User-Agent': 'park-ui-mcp-server/1.0.0'
            }
        });
        this.instance.interceptors.request.use((config) => {
            logDebug(`Making request to: ${config.url}`);
            return config;
        });
    }
    setGitHubApiKey(apiKey) {
        this.githubApiKey = apiKey;
        this.instance.defaults.headers.common['Authorization'] = `token ${apiKey}`;
    }
    get(url, config) {
        return this.instance.get(url, config);
    }
    post(url, data, config) {
        return this.instance.post(url, data, config);
    }
    put(url, data, config) {
        return this.instance.put(url, data, config);
    }
    delete(url, config) {
        return this.instance.delete(url, config);
    }
    getAxiosInstance() {
        return this.instance;
    }
}
export const axios = new AxiosWrapper();
