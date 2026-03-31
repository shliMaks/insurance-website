import React, { Component } from 'react';
import CheckoutButtons from './CheckoutButtons';

export default class CheckoutPlace extends Component {
  constructor(props) {
    super(props);

    this.state = {
      region: props.formData.region || '',
      city: props.formData.city || '',
      street: props.formData.street || '',
      apartment: props.formData.apartment || '',
      errors: {
        region: '',
        city: '',
        street: '',
        apartment: ''
      }
    };
  }

  handleChange = (e) => {
    const { name, value } = e.target;
    this.setState({ [name]: value });
  };

  validateForm = () => {
    let errors = {};
    const { region, city, street, apartment } = this.state;

    if (!region) {
      errors.region = 'Це поле обов\'язкове.';
    }

    if (!city) {
      errors.city = 'Це поле обов\'язкове.';
    }

    if (!street) {
      errors.street = 'Це поле обов\'язкове.';
    }

    if (!apartment) {
      errors.apartment = 'Це поле обов\'язкове.';
    } else if (!/^[0-9]/.test(apartment)) {
      errors.apartment = 'Номер квартири повинен складатися з цифр.';
    }

    return errors;
  };

  handleBack() {
    console.log("Form handle back")
    this.props.onClickBack()
  }

  handleSubmit = (e) => {
    e.preventDefault();
    const errors = this.validateForm();
    if (Object.keys(errors).length === 0) {
      this.props.onSubmitData({ ...this.state });
    };
    this.setState({ errors });
  }

  render() {
    const { region, city, street, apartment, errors } = this.state;

    return (
      <div className={`checkout-content ${this.props.heightStyle}`}>
        <div className="checkout-form-container">
          <h2 className="checkout-form-title">Місце реєстрації власника</h2>
          <form onSubmit={this.handleSubmit} className="checkout-custom-form">
            <div className="checkout-form-row">
              <div className="checkout-form-group">
                <label htmlFor="region" className="checkout-form-label">Область:</label>
                <input type="text" id="region" name="region" value={region} onChange={this.handleChange}
                  autoComplete="region" className={`checkout-form-input ${errors.region ? 'error' : ''}`} />
                {errors.region && <span className="error-message">{errors.region}</span>}
              </div>
              <div className="checkout-form-group">
                <label className="checkout-form-label" htmlFor="city">Місто реєстрації власника:</label>
                <input
                  className={`checkout-form-input ${errors.city ? 'error' : ''}`}
                  type="text"
                  id="city"
                  name="city"
                  value={city}
                  onChange={this.handleChange}
                />
                {errors.city && <span className="error-message">{errors.city}</span>}
              </div>
            </div>
            <div className="checkout-form-row">
              <div className="checkout-form-group">
                <label htmlFor="street" className="checkout-form-label">Вулиця і будинок:</label>
                <input
                  type="text"
                  id="street"
                  name="street"
                  value={street}
                  onChange={this.handleChange}
                  className={`checkout-form-input ${errors.street ? 'error' : ''}`}
                />
                {errors.street && <span className="error-message">{errors.street}</span>}
              </div>
              <div className="checkout-form-group">
                <label htmlFor="apartment" className="checkout-form-label">Квартира:</label>
                <input
                  type="text"
                  id="apartment"
                  name="apartment"
                  value={apartment}
                  onChange={this.handleChange}
                  className="checkout-form-input"
                />
                {errors.apartment && <span className="error-message">{errors.apartment}</span>}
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
