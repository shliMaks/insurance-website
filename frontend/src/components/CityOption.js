import React, { Component } from "react";


export default class SelectOptionCity extends Component {
  constructor(props) {
    super(props);
  }

  render() {
    const { city } = this.props;

    return (
      <option value={city.latin_city}>{city.cyrrilic_city}</option>
    );
  }

}

