import axios from "axios";

const InstanceAxios = axios.create({
    baseURL: "http://127.0.0.1:8000/api"
})

InstanceAxios.interceptors.request.use(
    (config)=>{
        const token = localStorage.getItem("token")
        
        if(token) {
            config.headers["Authorization"] = `Bearer ${token}`
        }
        return config
    },
    (error) => Promise.reject(error)
)

InstanceAxios.interceptors.response.use(
    (response) => response,
    async (error) =>{
        const originalRequest = error.config

        if(error.response.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true

            try{
                const refreshToken = localStorage.getItem("refreshToken")
                const res = await axios.post("http://127.0.0.1:8000/api/token/refresh/", {
                    refresh: refreshToken
                })
                localStorage.setItem('token', res.data.access)
                originalRequest.headers["Authorization"] = `Bearer ${res.data.access}`
                return axios(originalRequest)
            } catch (error) {
                localStorage.clear()
                console.log('refresh token error: ', error)
                window.location.href = '/login'
            }
        }
        return Promise.reject(error);
    }
)

export default InstanceAxios;