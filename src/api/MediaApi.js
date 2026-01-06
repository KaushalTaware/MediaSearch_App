import axios from "axios";

const UNSPLASH_KEY = import.meta.env.VITE_UNSPLASH_API_KEY;
const PEXELS_KEY = import.meta.env.VITE_PEXELS_API_KEY;
const TENOR_KEY = import.meta.env.VITE_TENOR_API_KEY;

export async function UnsplashImages(query,page=1,per_page=20){
    const res = await axios.get("https://api.unsplash.com/search/photos",{
        params:{
            query,page,per_page
        },
        headers:{
            Authorization:`Client-ID ${UNSPLASH_KEY}`
        }

    })
    return res.data.results;
}


export async function PexelsVideos(query,per_page=16){
    const res  = await axios.get("https://api.pexels.com/videos/search",{
        params:{
            query,per_page
        },
        headers:{
            Authorization:PEXELS_KEY
        }
    })
    return res.data.videos;
}


export async function TenorGifs(query,limit=20){
    const res = await axios.get("https://tenor.googleapis.com/v2/search",{
        params:{q:query,key:TENOR_KEY,limit}
    })
    return res.data.results;
}       