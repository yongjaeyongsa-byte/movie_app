import React from 'react'
import axios from 'axios'

const API_KEY = import.meta.env.VITE_TMDB_API_KEY // .env.local 에 적은 API 키를 가져온다
const MOVIE_URL = `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&language=ko-KR`


class App extends React.Component {
    state = {
        isLoading: true,
        movies: [],
    }
    getMovies = async () => {
        const {
            data: {result: movies},
        } = await axios.get(MOVIE_URL)
        //console.log(movies.data.results)
        this.setState({movies, isLoading: false})
    }

    componentDidMount() {
       this.getMovies()
    }

    render() {
        const {isLoading} = this.state
        // we are ready 부분에 영화 데이터를 출력
        return <div>{isLoading ? 'Loading...' : 'We are ready'}</div>
    }
}
export default App
