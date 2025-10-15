import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import './App.css';
import ProductList from './components/ProductList';
import AddProduct from './components/AddProduct';
import EditProduct from './components/EditProduct';

function App() {
  return (
    <Router>
      <div className="container">
        <div className="columns">
          <div className="column is-half is-offset-one-quarter">
            <Switch>
              <Route exact path="/" component={ProductList} />
              <Route path="/add" component={AddProduct} />
              <Route path="/edit/:id" component={EditProduct} />
            </Switch>
          </div>
        </div>
      </div>
    </Router>
  );
}

export default App;

