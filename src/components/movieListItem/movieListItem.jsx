import React, {useState} from 'react'
import './movieListItem.sass'

const movieListItem = ({name, viewers, favourite, like, onToggleFavourite, onToggleLike, onDeleted}) => {

    return (
        <li className={`list-group-item listGroupItem d-flex justify-content-between ${favourite ? 'favourite' : ''} ${like ? 'like' : ''}`}>
            <span className='list-group-item-label listGroupItemLabel' onClick={onToggleLike}>
                {name}
            </span>
            <input type="number" className='list-group-item-input listGroupItemInput' defaultValue={viewers} />
            <div className="d-flex justify-content-center align-items-center">
                <button type='button' className='btn-cookie btnCookie btn-sm' onClick={onToggleFavourite}>
                    <i className="fas fa-cookie"></i>
                </button>
                <button type='button' className='btn-trash btnTrash btn-sm' onClick={onDeleted}>
                    <i className="fas fa-trash"></i>
                </button>
                <i className="fas fa-star faStar"></i>
            </div>
        </li>
    )
}

export default movieListItem