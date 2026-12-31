import React from 'react'
import './AppInfo.sass'

const AppInfo = ({data}) => {

    const lookData = data.filter(item => (
        item.favourite === true
    ))

    return (
        <div className='AppInfo'>
            <p className='fs-3 text-uppercase'>Barcha kinolar soni: {data.length}</p>
            <p className='fs-4 text-uppercase'>Sevimli film: {lookData.length}</p>
        </div>
    )
}

export default AppInfo