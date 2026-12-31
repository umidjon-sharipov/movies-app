import React, {useState, useEffect} from 'react'
import './AppFilter.sass'

const AppFilter = ({main, setMain}) => {

    return (
        <>
            <div className="btn-group btnGroup">
                <button className={`btn ${main === 'barcha' ? 'btn-dark' : 'btn-outline-dark'}`} type="button" onClick={() => setMain('barcha')}>Barcha kinolar</button>
                <button className={`btn ${main === 'mashhur' ? 'btn-dark' : 'btn-outline-dark'}`} type="button" onClick={() => setMain('mashhur')}>Mashhur kinolar</button>
                <button className={`btn ${main === 'eng' ? 'btn-dark' : 'btn-outline-dark'}`} type="button" onClick={() => setMain('eng')}>Eng ko'p ko'rilgan kinolar</button>
            </div>
        </>
    )
}

export default AppFilter