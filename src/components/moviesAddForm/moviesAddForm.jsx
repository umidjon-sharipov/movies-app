import React, { useState, useEffect } from 'react'
import './moviesAddForm.sass'

function moviesAddForm({formHandle, not, inputName, inputViewers, setInputName, setInputViewers}) {

    return (
        <div className='moviesAddForm movies-add-form'>
            <h3>Yangi kino qo'shish</h3>
            <form className={`addForm add-form d-flex ${not ? 'not' : ''}`} onSubmit={formHandle}>
                <input type="text" className='form-control formControl new-post-label' placeholder="Qanday kino?" name='name' value={inputName} onChange={e => setInputName(e.target.value)} />
                <input type="number" className='form-control formControl new-post-label' placeholder="Nechi marotaba ko'rilgan?" name='viewers' value={inputViewers} onChange={e => setInputViewers(e.target.value)} />
                <button type='submit' className='btn btn-outline-dark'>
                    Qo'shish
                </button>
            </form>
        </div>
    )
}

export default moviesAddForm