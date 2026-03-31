import React, { Component } from "react";
import { render } from "react-dom";
import RouterPage from "./Router";

export default class App extends Component {
  constructor(props) {
    super(props);
  }

  componentDidMount() {
    fetch("/api/set-csrf-cookie/", {
      method: "GET",
      credentials: "include",
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to set CSRF cookie");
        }
      })
      .catch((error) => console.error("Error setting CSRF cookie:", error));
  }

  render() {
    return (
      <div className="center">
        <RouterPage />
      </div>
    );
  }
}

const appDiv = document.getElementById("app");
render(<App />, appDiv);
