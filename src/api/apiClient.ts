import axios, { AxiosHeaders, type InternalAxiosRequestConfig } from 'axios'
import { bearerToken } from './api';



export const apiClient = axios.create()

apiClient.interceptors.request.use(async(config: InternalAxiosRequestConfig)=> 
    {
        if(!config.headers){config.headers = new axios.AxiosHeaders()}
        const token = `Bearer ${bearerToken}`
        if (typeof config.headers.set === "function") {

    config.headers.set("Authorization", token);
  } else {
    (config.headers as AxiosHeaders)["Authorization"] = token;
  }
        return config
    });