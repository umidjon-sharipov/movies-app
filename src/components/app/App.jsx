import React, { useState, useEffect, useRef } from 'react';
import './App.css';
import AppInfo from '../AppInfo/AppInfo.jsx';
import SearchPanel from '../SearchPanel/SearchPanel.jsx';
import AppFilter from '../AppFilter/AppFilter.jsx';
import MovieList from '../movieList/movieList.jsx';
import MoviesAddForm from '../moviesAddForm/moviesAddForm.jsx';

function App() {

    const [movies, setMovies] = useState(() => {
        const localMovies = localStorage.getItem('movies')
        return localMovies ? JSON.parse(localMovies) : [
            { name: 'kino 1', viewers: 988, favourite: false, id: 1, like: true },
            { name: 'zo\'r kino', viewers: 789, favourite: false, id: 2, like: false },
            { name: 'qiziqarli kino', viewers: 1091, favourite: true, id: 3, like: false },
        ]
    });

    useEffect(() => {
        localStorage.setItem('movies', JSON.stringify(movies))
    }, [movies])

    const onToggleFavourite = (id) => {
        setMovies(movies.map(movie => {
            if (movie.id === id) {
                return { ...movie, favourite: !movie.favourite };
            }
            return movie;
        }));
    };

    const onToggleLike = (id) => {
        setMovies(movies.map(movie => {
            if (movie.id === id) {
                return { ...movie, like: !movie.like };
            }
            return movie;
        }));
    };

    const [not, setNot] = useState(false)

    const [inputName, setInputName] = useState('')
    const [inputViewers, setInputViewers] = useState('')

    const [searchPanel, setSearchPanel] = useState('')

    const formHandle = e => {
        e.preventDefault()

        const formData = new FormData(e.target)
        const moviesData = Object.fromEntries(formData)

        if (moviesData.name.trim() && moviesData.viewers.trim()) {

            if (not) {
                setNot(false)
            }

            moviesData.viewers = Number(moviesData.viewers)
            moviesData.id = Date.now()
            moviesData.favourite = false
            moviesData.like = false

            setMovies([...movies, moviesData])
            setInputName('')
            setInputViewers('')
        } else {
            setNot(true)
        }
    }

    const onDeleted = id => {
        const newArr = movies.filter(item => (
            item.id !== id
        ))

        setMovies(newArr)
    }

    const [filteredMovies, setFilteredMovies] = useState([])
    useEffect(() => {
        setMain('qidiruv')
        setFilteredMovies(movies.filter(movie => movie.name.toLowerCase().includes(searchPanel.toLowerCase())))
        console.log(filteredMovies)

        if (searchPanel.trim() === '') {
            setMain('barcha')
        }
    }, [searchPanel])

    const [main, setMain] = useState('barcha')

    const mashhurMovies = movies.filter(arr => arr.like !== false)
    const engKopKorilgan = movies.filter(arr => arr.viewers > 1000)

    useEffect(() => {
        if (main === 'mashhur') {
            console.log(mashhurMovies)
        } else if (main === 'eng') {
            console.log(engKopKorilgan)
        } else if (main === 'qidiruv') {
            console.log(filteredMovies)
        }
    }, [main])

    return (
        <>
            <div className="app font-monospace">
                <div className='content'>
                    <AppInfo data={movies} />
                    <div className='SearchPanel'>
                        <SearchPanel searchPanel={searchPanel} setSearchPanel={setSearchPanel} />
                        <AppFilter main={main} setMain={setMain} />
                    </div>
                    <MovieList data={movies} onToggleFavourite={onToggleFavourite} onToggleLike={onToggleLike} onDeleted={onDeleted} main={main} mashhurMovies={mashhurMovies} engKopKorilgan={engKopKorilgan} filteredMovies={filteredMovies} />
                    <MoviesAddForm formHandle={(e) => formHandle(e)} not={not} inputName={inputName} inputViewers={inputViewers} setInputName={setInputName} setInputViewers={setInputViewers} />
                </div>
            </div>
        </>
    );
}

export default App;