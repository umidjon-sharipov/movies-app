import React from 'react'
import './SearchPanel.sass'

const SearchPanel = ({ searchPanel, setSearchPanel }) => {
    return (
        <>
            <input 
                type="text" 
                className='form-control search-input searchInput'
                placeholder='kinolarni qidirish'
                value={searchPanel}
                onChange={(e) => setSearchPanel(e.target.value)}
            />
        </>
    )
}

export default SearchPanel