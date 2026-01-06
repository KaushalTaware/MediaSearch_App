import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { PexelsVideos, TenorGifs, UnsplashImages } from '../api/mediaApi'
import { setLoading, setError, setResults } from '../redux/features/SearchSlice'
import { useEffect } from 'react'
import ResultCard from './ResultCard'

const ResultGrid = () => {


  const dispatch = useDispatch()
  const { query, activeTab, results, loading, error } = useSelector((store) => store.search)

  useEffect(function () {
    if (!query) return
    const getData = async () => {
      try {
        dispatch(setLoading())
        let data = []
        if (activeTab == 'Images') {
          const response = await UnsplashImages(query)


          data = response.map(item => ({
            id: item.id,
            type: 'photo',
            title: item.user.username || 'Photo',
            thumbnail: item.urls.small,
            src: item.urls.full,
            url: item.links.html
          }))


        }
        if (activeTab == 'Videos') {
          const response = await PexelsVideos(query)



          data = response.map(item => ({
            id: item.id,
            type: 'video',
            title: item.user?.name || 'Video',
            thumbnail: item.image,
            src: item.video_files?.[0]?.link || '',
            url: item.url
          }))

        }
        if (activeTab == 'Gifs') {
          const response = await TenorGifs(query)

          data = response.map(item => ({
            id: item.id,
            type: 'gif',
            title: item.title || 'GIF',
            thumbnail: item.media_formats.tinygif.url,
            src: item.media_formats.gif.url,
            url: item.url
          }))


        }

        dispatch(setResults(data))

      } catch (err) {
        dispatch(setError(err.message))
      }
    }
    getData()
  }, [query, activeTab, dispatch])

  if (error) return <h1>Error</h1>
  if (loading) return <h1>Loading...</h1>

  return (
    <div className='gap-[1vw] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 '>
      {results.map((item, idx) => {
        return <div key={idx} className='lg:w-[24vw] md:w-[49vw] w-full h-80  '>
          <ResultCard item={item} />

        </div>
      })}
    </div>
  )
}

export default ResultGrid