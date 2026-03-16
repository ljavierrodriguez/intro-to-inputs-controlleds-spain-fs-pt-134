import React, { useState } from 'react'

const Formulario = () => {

    const [username, setUsername] = useState("lrodriguez@gmail.com")
    const [password, setPassword] = useState("123456")
    const [remember, setRemember] = useState(false)
    const [error, setError] = useState({})

    const handleSubmit = (e) => {
        e.preventDefault()
        let hasError = false
        /* 
        codigo para validar el formulario
        */

        if(username === ''){
            setError((error) => ({
                ...error,
                username: 'El campo username es obligatorio'
            }))
            hasError = true
        } else {
            const newError = {...error}
            delete newError.username
            setError(newError)
        }
        if(password === ''){
            setError((error) => ({
                ...error,
                password: 'El campo password es obligatorio'
            }))
            hasError = true
        } else if(password.length < 8){
            setError((error) => ({
                ...error,
                password: 'El campo password debe tener un minimo de 8 caracteres'
            }))
            hasError = true
        }  else {
            const newError = {...error}
            delete newError.password
            setError(newError)
        }


        if(!hasError){
            console.log({ username, password, remember })
            setUsername("")
            setPassword("")
            setRemember(false)
            /* codigo para cuando la  */
        }
    }

    return (
        <form className='w-50 mx-auto my-5' onSubmit={handleSubmit}>

            <div className={"form-group mb-3"}>
                <label htmlFor="username" className="form-label">Username:</label>
                <input type="email" className={"form-control " + (error?.username? 'is-invalid': '')} id="username" placeholder='email@domain.com' value={username}
                onChange={(e) => setUsername(e.target.value)} />
                <span className="invalid-feedback">{error.username}</span>
            </div>

            <div className="form-group mb-3">
                <label htmlFor="password" className="form-label">Password:</label>
                <input type="password" className={"form-control " + (error?.password? 'is-invalid': '')} id="password" placeholder='********' value={password}
                onChange={(e) => setPassword(e.target.value)} />
                <span className="invalid-feedback">{error?.password}</span>
            </div>

            <div className="input-group mb-3">
                <label htmlFor="username" className="form-label">Remember me: 
                    <input type="checkbox" className='form-check-input mx-2' id="remember_me" checked={remember}
                    onChange={(e) => setRemember(e.target.checked)} />
                </label>
            </div>

            <button className="btn btn-primary w-100 py-2">Login</button>


        </form>
    )
}

export default Formulario