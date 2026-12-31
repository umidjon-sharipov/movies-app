import React from 'react'
import './movieList.sass'
import MovieListItem from '../movieListItem/movieListItem.jsx'

function movieList({data, onToggleFavourite, onToggleLike, onDeleted, main, mashhurMovies, engKopKorilgan, filteredMovies}) {
    return (
        <ul className='movieList movie-list'>
            {main === 'barcha' ?  data.map((item) => (<MovieListItem key={item.id} name={item.name} viewers={item.viewers} favourite={item.favourite} like={item.like} onToggleFavourite={() => onToggleFavourite(item.id)} onToggleLike={() => onToggleLike(item.id)} onDeleted={() => onDeleted(item.id)} />)) : null}
            {main === 'mashhur' ? mashhurMovies.map((item) => (<MovieListItem key={item.id} name={item.name} viewers={item.viewers} favourite={item.favourite} like={item.like} onToggleFavourite={() => onToggleFavourite(item.id)} onToggleLike={() => onToggleLike(item.id)} onDeleted={() => onDeleted(item.id)} />)) : null}
            {main === 'eng' ? engKopKorilgan.map((item) => (<MovieListItem key={item.id} name={item.name} viewers={item.viewers} favourite={item.favourite} like={item.like} onToggleFavourite={() => onToggleFavourite(item.id)} onToggleLike={() => onToggleLike(item.id)} onDeleted={() => onDeleted(item.id)} />)) : null}
            {main === 'qidiruv' ? filteredMovies.map((item) => (<MovieListItem key={item.id} name={item.name} viewers={item.viewers} favourite={item.favourite} like={item.like} onToggleFavourite={() => onToggleFavourite(item.id)} onToggleLike={() => onToggleLike(item.id)} onDeleted={() => onDeleted(item.id)} />)) : null}
        </ul>
    )
}

export default movieList