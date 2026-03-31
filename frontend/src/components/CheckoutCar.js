import React, { Component } from 'react';
import { withRouter } from 'react-router-dom';
import CheckoutButtons from './CheckoutButtons';

class CheckoutCar extends Component {
  constructor(props) {
    super(props);

    this.state = {
      brand: props.formData.brand || '',
      model: props.formData.model || '',
      year: props.formData.year || '',
      vin: props.formData.vin || '',
      plate: props.formData.plate || '',
      errors: {
        brand: '',
        model: '',
        year: '',
        vin: '',
        city: '',
        plate: '',
      },
    };
  }

  handleChange = (e) => {
    const { name, value } = e.target;
    this.setState({ [name]: value });
  };

  validateForm = () => {
    let errors = {};
    const { insuranceType } = this.props;
    const { brand, model, year, vin, plate } = this.state;

    if (!brand) {
      errors.brand = 'Це поле обов\'язкове.';
    }

    if (!model) {
      errors.model = 'Це поле обов\'язкове.';
    }

    if (insuranceType != "zelena-karta") {
      if (!year) {
        errors.year = 'Це поле обов\'язкове.';
      } else if (!/^\d{4}$/.test(year) || year < 1886 || year > new Date().getFullYear()) {
        errors.year = 'Невірний рік випуску.';
      }
    }

    if (insuranceType != "zelena-karta") {
      if (!vin) {
        errors.vin = 'Це поле обов\'язкове.';
      }
    }

    if (!plate) {
      errors.plate = 'Це поле обов\'язкове.';
    }

    return errors;
  };

  handleSubmit = (e) => {
    e.preventDefault();
    const errors = this.validateForm();
    if (Object.keys(errors).length === 0) {
      this.props.onSubmitData({ ...this.state });
    };
    this.setState({ errors });
  };

  handleBack() {
    this.props.onClickBack()
  }

  render() {
    const { brand, model, year, vin, plate, errors } = this.state;

    return (
      <div className={`checkout-content ${this.props.heightStyle}`}>
        <div className="checkout-form-container">
          <h2 className="checkout-form-title">Дані про автомобіль</h2>
          <form onSubmit={this.handleSubmit} className="checkout-custom-form">
            <div className="checkout-form-row">
              <div className="checkout-form-group">
                <label className="checkout-form-label" htmlFor="brand">Марка:</label>
                <input
                  className={`checkout-form-input ${errors.brand ? 'error' : ''}`}
                  type="text"
                  id="brand"
                  name="brand"
                  value={brand}
                  onChange={this.handleChange}
                />
                {errors.brand && <span className="error-message">{errors.brand}</span>}
              </div>
              <div className="checkout-form-group">
                <label className="checkout-form-label" htmlFor="model">Модель:</label>
                <input className={`checkout-form-input ${errors.model ? 'error' : ''}`}
                  type="text" id="model" name="model" value={model} onChange={this.handleChange}
                />
                {errors.model && <span className="error-message">{errors.model}</span>}
              </div>
            </div>
            {this.props.osago ?
              <div className="checkout-form-row">
                <div className="checkout-form-group">
                  <label className="checkout-form-label" htmlFor="year">Рік випуску:</label>
                  <input
                    className={`checkout-form-input ${errors.year ? 'error' : ''}`}
                    type="text"
                    id="year"
                    name="year"
                    value={year}
                    onChange={this.handleChange}
                  />
                  {errors.year && <span className="error-message">{errors.year}</span>}
                </div>
                <div className="checkout-form-group">
                  <label className="checkout-form-label" htmlFor="vin">VIN код:</label>
                  <input
                    className={`checkout-form-input ${errors.vin ? 'error' : ''}`}
                    type="text"
                    id="vin"
                    name="vin"
                    value={vin}
                    onChange={this.handleChange}
                  />
                  {errors.vin && <span className="error-message">{errors.vin}</span>}
                </div>
              </div> : null}
            <div className="checkout-form-row">
              <div className="checkout-form-group">
                <label className="checkout-form-label" htmlFor="plate">Номер авто:</label>
                <input
                  className={`checkout-form-input ${errors.plate ? 'error' : ''}`}
                  type="text"
                  id="plate"
                  name="plate"
                  value={plate}
                  onChange={this.handleChange}
                />
                {errors.plate && <span className="error-message">{errors.plate}</span>}
              </div>
            </div>
            <CheckoutButtons
              buttonStyle={this.props.buttonStyle}
              handleBack={() => this.handleBack()} />
          </form>
        </div>
      </div>
    );
  };
};


export default withRouter(CheckoutCar);
