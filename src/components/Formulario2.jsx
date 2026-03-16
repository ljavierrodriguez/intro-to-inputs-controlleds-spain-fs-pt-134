import React, { useState } from 'react'

const Formulario2 = () => {

    const [form, setForm] = useState({
        username: '',
        password: '',
        remember: false
    })

    const handleChange = (e) => {
        const { id, value, checked } = e.target
        setForm({
            ...form,
            [id]: (id === 'remember' ? checked : value) 
        })
    }

    const handleSubmit = (e) => {
        e.preventDefault()

        console.log(form)
        setForm({
            username: '',
            password: '',
            remember: false
        })
    }

    return (
        <form className='w-50 mx-auto my-5' onSubmit={handleSubmit}>

            <div className="form-group mb-3">
                <label htmlFor="username" className="form-label">Username:</label>
                <input type="email" className="form-control" id="username" placeholder='email@domain.com' value={form.username}
                    onChange={handleChange} />
            </div>

            <div className="form-group mb-3">
                <label htmlFor="password" className="form-label">Password:</label>
                <input type="password" className="form-control" id="password" placeholder='********' value={form.password}
                    onChange={handleChange} />
            </div>

            <div className="input-group mb-3">
                <label htmlFor="username" className="form-label">Remember me:
                    <input type="checkbox" className='form-check-input mx-2' id="remember" checked={form.remember}
                        onChange={handleChange} />
                </label>
            </div>

            <button className="btn btn-primary w-100 py-2">Login</button>


        </form>
    )
}

export default Formulario2