import './Movie.css'

/**
 * @param {{ year: string, title: string, summary: string, poster: string, genres: string[] }} props
 */

function Movie({ title, year, summary, poster, genres }) {
    return (
        <div class="movie">
            <img src={poster} alt={title} title={title} />
            <div class="movie__data">
                <h3 class="movie__title">{title}</h3>
                <h5 class="movie__year">{year}</h5>
                <p class="movie__summary">{summary}</p>
                <ul class="movie_genres">
                    {genres.map((genre,index) => {
                        return <li key={index} class="movie__genre">{genre}</li>
                    })}
                </ul>
                <p class="movie__summary">{summary.slice(0, 180)}...</p>
            </div>
        </div>
    )
}

export default Movie