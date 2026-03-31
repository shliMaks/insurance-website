import React, { Component } from "react";


export default class SelectOptionCar extends Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <div className={`checkout-form-buttons ${this.props.buttonStyle}`}>
        <button
          type="button"
          className="btn submit-button"
          onClick={() => this.props.handleBack()}>Назад</button>
        <button
          type="submit"
          className="btn submit-button">Далі</button>
      </div>
    );
  }

}

