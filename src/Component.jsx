import axios from "axios"
import { useEffect, useState } from "react"

const Component = (Display, url) => {
    let [movie, setMovie] = useState([])
    let [flag, setFlag] = useState(true)

    return function MovieData() {
        useEffect(() => {
            flag ? axios.get(url)
                .then(res => {
                    setMovie(res.data.results)
                    setFlag(false)
                })
                .catch(err => {
                    console.log(err)
                }) : null
        }, [])
        return <Display value={movie} />
    }
}
export default Component