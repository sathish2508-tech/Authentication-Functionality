import {Component} from 'react'
import {Redirect} from 'react-router-dom'
import Cookies from 'js-cookie'

import './index.css'

class Login extends Component {
  state = {
    isLoading: false,
  }

  onLoginSuccess = jwtToken => {
    const {history} = this.props

    Cookies.set('jwt_token', jwtToken, {
      expires: 30,
    })

    history.replace('/')
  }

  onClickLogin = async () => {
    this.setState({isLoading: true})

    const userDetails = {
      username: 'rahul',
      password: 'rahul@2021',
    }

    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }

    const response = await fetch('https://apis.ccbp.in/login', options)
    const data = await response.json()

    if (response.ok === true) {
      this.onLoginSuccess(data.jwt_token)
    }

    this.setState({isLoading: false})
  }

  render() {
    const jwtToken = Cookies.get('jwt_token')

    if (jwtToken !== undefined) {
      return <Redirect to="/" />
    }

    const {isLoading} = this.state

    return (
      <div className="login-container">
        <h1 className="login-heading">Please Login</h1>

        <button
          type="button"
          className="login-button"
          onClick={this.onClickLogin}
          disabled={isLoading}
        >
          Login with Sample Creds
        </button>
      </div>
    )
  }
}

export default Login
