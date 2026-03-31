import React, { Component } from 'react';
import CheckoutButtons from './CheckoutButtons';

export default class CheckoutPersonal extends Component {
  constructor(props) {
    super(props);

    this.state = {
      surname: props.formData.surname || '',
      name: props.formData.name || '',
      fathername: props.formData.fathername || '',
      birthdate: props.formData.birthdate || '',
      phone: props.formData.phone || '',
      email: props.formData.email || '',
      errors: {
        surname: '',
        name: '',
        fathername: '',
        birthdate: '',
        phone: '',
        email: '',
      }
    };
  }

  handleChange = (e) => {
    const { name, value } = e.target;
    this.setState({ [name]: value });
  };

  validateForm = () => {
    let errors = {};
    const { surname, name, fathername, birthdate, phone, email } = this.state;

    if (!surname) {
      errors.surname = 'Це поле обов\'язкове.';
    } else if (/\d/.test(surname)) {
      errors.surname = 'Прізвище не може містити цифр.';
    } else if (!/^[А-Яа-яієєґ'їІЄЄҐ\s-]+$/.test(surname)) {
      errors.surname = 'Прізвище може містити літери кирилиці, пробіли та дефіси.';
    }

    if (!name) {
      errors.name = 'Це поле обов\'язкове.';
    } else if (/\d/.test(name)) {
      errors.name = 'Ім\'я не може містити цифри.';
    } else if (!/^[А-Яа-яієєґ'їІЄЄҐ\s-]+$/.test(name)) {
      errors.name = 'Ім\'я може містити літери кирилиці, пробіли та дефіси.';
    }

    if (!fathername) {
      errors.fathername = 'Це поле обов\'язкове.';
    } else if (/\d/.test(fathername)) {
      errors.fathername = 'По-батькові не може містити цифри.';
    } else if (!/^[А-Яа-яієєґ'їІЄЄҐ\s-]+$/.test(fathername)) {
      errors.fathername = 'По-батькові може містити літери кирилиці, пробіли, дефіси та апострофи.';
    }


    if (!birthdate) {
      errors.birthdate = 'Це поле обов\'язкове.';
    } else {
      const birthYear = new Date(birthdate).getFullYear();
      const currentYear = new Date().getFullYear();

      if (currentYear - birthYear < 18) {
        errors.birthdate = 'Вам має бути більше 18 років.';
      }

      if (birthYear > currentYear || birthYear < 1924) {
        errors.birthdate = 'Невірний рік народження.';
      }
    }


    if (!phone) {
      errors.phone = 'Це поле обов\'язкове.';
    } else if (!/^\+?[\d\s-]{7,15}$/.test(phone)) {
      errors.phone = 'Невірний формат телефону.';
    }

    if (!email) {
      errors.email = 'Це поле обов\'язкове.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = 'Невірний формат електронної пошти.';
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
    const { surname, name, fathername, birthdate, phone, email, errors } = this.state;

    return (
      <div className={`checkout-content ${this.props.heightStyle}`}>
        <div className="checkout-form-container">
          <h2 className="checkout-form-title">Особисті дані</h2>
          <form onSubmit={this.handleSubmit} className="checkout-custom-form">
            <div className="checkout-form-row">
              <div className="checkout-form-group">
                <label htmlFor="surname" className="checkout-form-label">Прізвище:</label>
                <input type="text" id="surname" name="surname" value={surname} onChange={this.handleChange}
                  className={`checkout-form-input ${errors.surname ? 'error' : ''}`} />
                {errors.surname && <span className="error-message">{errors.surname}</span>}
              </div>
              <div className="checkout-form-group">
                <label htmlFor="name" className="checkout-form-label">Ім'я:</label>
                <input type="text" id="name" name="name" value={name} onChange={this.handleChange}
                  autoComplete="name" className={`checkout-form-input ${errors.name ? 'error' : ''}`} />
                {errors.name && <span className="error-message">{errors.name}</span>}
              </div>
            </div>
            <div className="checkout-form-row">
              <div className="checkout-form-group">
                <label htmlFor="fathername" className="checkout-form-label">По батькові:</label>
                <input type="text" id="fathername" name="fathername" value={fathername} onChange={this.handleChange}
                  className={`checkout-form-input ${errors.fathername ? 'error' : ''}`}
                />
                {errors.fathername && <span className="error-message">{errors.fathername}</span>}
              </div>
              <div className="checkout-form-group">
                <label htmlFor="birthdate" className="checkout-form-label">Дата народження:</label>
                <input type="date" id="birthdate" name="birthdate" value={birthdate} onChange={this.handleChange}
                  className={`checkout-form-input ${errors.birthdate ? 'error' : ''}`}
                />
                {errors.birthdate && <span className="error-message">{errors.birthdate}</span>}
              </div>
            </div>
            <div className="checkout-form-row">
              <div className="checkout-form-group">
                <label htmlFor="phone" className="checkout-form-label">Телефон:</label>
                <input type="tel" id="phone" name="phone" value={phone} onChange={this.handleChange}
                  autoComplete="phone" className={`checkout-form-input ${errors.phone ? 'error' : ''}`}
                />
                {errors.phone && <span className="error-message">{errors.phone}</span>}
              </div>
              <div className="checkout-form-group">
                <label htmlFor="email" className="checkout-form-label">Ел. пошта:</label>
                <input type="email" id="email" name="email" value={email} onChange={this.handleChange}
                  autoComplete="email" className={`checkout-form-input ${errors.email ? 'error' : ''}`}
                />
                {errors.email && <span className="error-message">{errors.email}</span>}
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
