import {Switch, Route} from 'react-router-dom'

import Login from './components/Login'
import Home from './components/Home'
import About from './components/About'
import ProductedRoute from './components/ProtectedRoute'
import NotFound from './components/NotFound'

import './App.css'

const App = () => (
  <Switch>
    <Route exact path="/login" component={Login} />
    <ProductedRoute exact path="/" component={Home} />
    <ProductedRoute exact path="/about" component={About} />
    <Route component={NotFound} />
  </Switch>
)

export default App
