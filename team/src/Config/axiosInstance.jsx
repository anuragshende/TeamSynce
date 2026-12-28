import axios from "axios"


export let axiosinstance = axios.create({
            
             baseURL:'https://api.team-sync.space/api',
             withCredentials:true,

})