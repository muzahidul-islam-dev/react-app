import React from 'react'

function Student({student}) {
    const {name, email} = student;
    return (
        <div className='border rounded-lg my-10 py-10 px-15'>
            <h3>Name: {name}</h3>
            <h3>Name: {email}</h3>
        </div>
    )
}

export default Student
