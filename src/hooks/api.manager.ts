

import { useSessionStore } from "./session-store";
import type { AxiosInstance } from "axios";
import axios from "axios";



function addAccessTokenInterceptorToInstance(
  api: AxiosInstance
) {
  const interceptTokenHeader = api.interceptors.request.use(async (config) => {
    const { accessToken } = useSessionStore.getState()

    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`
    }

    return config
  })

  return () => {
    api.interceptors.request.eject(interceptTokenHeader)
  }
}

export const apiUsers = axios.create({
    baseURL: import.meta.env.VITE_USER_SERVICE,
    timeout:30000,
    withCredentials: true
})
addAccessTokenInterceptorToInstance(apiUsers)

export const apiAuth = axios.create({
    baseURL: import.meta.env.VITE_AUTH_SERVICE,
    timeout:30000,
    withCredentials: true
})
addAccessTokenInterceptorToInstance(apiAuth)

