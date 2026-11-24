import React, { Component } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { products } from "./products";
import Navbar from "./navbar";
import "./App.css";

// Parent Class Component containing state data, quantity handlers, and sorting method
class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      products: products,
      sortType: "normal"
    };
  }

  handleIncrement = (addvalue) => {
    const updatedProducts = this.state.products.map((product) => {
      if (product.id === addvalue.id) {
        return { ...product, value: product.value + 1 };
      }
      return product;
    });
    this.setState({ products: updatedProducts });
  };

  handleDecrement = (subvalue) => {
    if (subvalue.value > 0) {
      const updatedProducts = this.state.products.map((product) => {
        if (product.id === subvalue.id) {
          return { ...product, value: product.value - 1 };
        }
        return product;
      });
      this.setState({ products: updatedProducts });
    }
  };

  handleSort = (e) => {
    const rawVal = e.target ? e.target.value : e;
    const sortType = String(rawVal).toLowerCase();
    const sortedProducts = [...this.state.products];

    if (sortType === "lowest") {
      sortedProducts.sort((a, b) => a.price - b.price);
    } else if (sortType === "highest") {
      sortedProducts.sort((a, b) => b.price - a.price);
    } else {
      // Normal: default arrangement by id number in ascending order
      sortedProducts.sort((a, b) => a.id - b.id);
    }

    this.setState({ products: sortedProducts, sortType: rawVal });
  };

  render() {
    // Chaining map and reduce to compute total quantity
    const totalQuantity = this.state.products
      .map((product) => product.value)
      .reduce((accumulator, currentValue) => accumulator + currentValue, 0);

    return (
      <div className="App">
        <Navbar
          products={this.state.products}
          totalQuantity={totalQuantity}
          sortType={this.state.sortType}
          onSort={this.handleSort}
          onIncrement={this.handleIncrement}
          onDecrement={this.handleDecrement}
        />
      </div>
    );
  }
}

export default App;
