import React, { Component } from 'react';

export default class CheckoutTraveler extends Component {
  constructor(props) {
    super(props);

    this.state = {
      cyrrilicSurname: props.formData.cyrrilicSurname || '',
      cyrrilicName: props.formData.cyrrilicName || '',
      latinSurname: props.formData.latinSurname || '',
      latinName: props.formData.latinName || '',
      birthdate: props.formData.birthdate || '',
      phone: props.formData.phone || '',
      email: props.formData.email || '',
      series: props.formData.series || '',
      number: props.formData.number || '',
      documentCreationDate: props.formData.documentCreationDate || '',
      travelersCounter: props.travelersCounter,

      errors: {
        cyrrilicSurname: '',
        cyrrilicName: '',
        latinSurname: '',
        latinName: '',
        birthdate: '',
        phone: '',
        email: '',
        series: '',
        number: '',
        documentCreationDate: '',
      }
    };
  };

  handleChange = (e) => {
    const { name, value } = e.target;
    this.setState({ [name]: value });
  };

  validateForm = () => {
    let errors = {};
    const {
      cyrrilicSurname,
      cyrrilicName,
      latinSurname,
      latinName,
      birthdate,
      phone,
      email,
      series,
      number,
      documentCreationDate,
    } = this.state;

    if (!cyrrilicSurname) {
      errors.cyrrilicSurname = 'Це поле обов\'язкове.';
    } else if (/\d/.test(cyrrilicSurname)) {
      errors.cyrrilicSurname = 'Прізвище не може містити цифр.';
    }

    if (!cyrrilicName) {
      errors.cyrrilicName = 'Це поле обов\'язкове.';
    } else if (/\d/.test(cyrrilicName)) {
      errors.cyrrilicName = 'Ім\'я не може містити цифри.';
    }

    if (!latinSurname) {
      errors.latinSurname = 'Це поле обов\'язкове.';
    } else if (/\d/.test(latinSurname)) {
      errors.latinSurname = 'Прізвище не може містити цифри.';
    }

    if (!latinName) {
      errors.latinName = 'Це поле обов\'язкове.';
    } else if (/\d/.test(latinName)) {
      errors.latinName = 'Ім\'я не може містити цифри.';
    }

    if (!birthdate) {
      errors.birthdate = 'Це поле обов\'язкове.';
    } else {
      const birthYear = new Date(birthdate).getFullYear();
      const currentYear = new Date().getFullYear();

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

    if (!series) {
      errors.series = "Це поле обов'язкове.";
    } else if (!/^\d{13}$/.test(series)) {
      errors.series = "Номер має містити рівно 13 цифр.";
    }

    if (!number) {
      errors.number = "Це поле обов'язкове.";
    } else if (!/^\d{9}$/.test(number)) {
      errors.number = "Номер має містити рівно 9 цифр.";
    }

    if (!documentCreationDate) {
      errors.documentCreationDate = 'Це поле обов\'язкове.';
    }
    // else {
    //   const creationYear = new Date(documentCreationDate).getFullYear();
    //   const currentYear = new Date().getFullYear();

    //   if (currentYear - creationYear > 11) {
    //     errors.documentCreationDate = 'Документ діє тільки 10 років.';
    //   }
    // }

    return errors;
  };

  handleSubmit = (e) => {
    e.preventDefault();
    let errors = this.validateForm();
    errors = {}
    if (Object.keys(errors).length === 0) {
      this.props.onSubmitData({ ...this.state });
    };

    this.setState((prevState) => ({
      errors: errors,
      travelersCounter: prevState.travelersCounter + 1,
      cyrrilicSurname: '',
      cyrrilicName: '',
      latinSurname: '',
      latinName: '',
      birthdate: '',
      phone: '',
      email: '',
      series: '',
      number: '',
      documentCreationDate: '',
    }))
  };

  render() {
    const {
      cyrrilicSurname,
      cyrrilicName,
      latinSurname,
      latinName,
      birthdate,
      phone,
      email,
      series,
      number,
      documentCreationDate,
      travelersCounter,
      errors
    } = this.state;
    const { submitScreen, formIndex } = this.props;

    return (
      <div className={`checkout-content ${this.props.heightStyle}`}>
        <div className="checkout-form-container">
          <form onSubmit={this.handleSubmit} className="checkout-custom-form">
            <p className="checkout-form-title checkout-form-container-multiple">
              {!submitScreen ?
                `Дані подорожуючого №${travelersCounter}` :
                `Дані подорожуючого №${formIndex + 1}`
              }
            </p>
            <div className="checkout-form-row">
              <div className="checkout-form-group">
                <label htmlFor={`latinSurname-${travelersCounter}`} className="checkout-form-label">Прізвище латиницею:</label>
                <input type="text" id={`latinSurname-${travelersCounter}`} name="latinSurname" value={latinSurname} onChange={this.handleChange}
                  className={`checkout-form-input ${errors.latinSurname ? 'error' : ''}`} />
                {errors.latinSurname && <span className="error-message">{errors.latinSurname}</span>}
              </div>
              <div className="checkout-form-group">
                <label htmlFor={`latinName-${travelersCounter}`} className="checkout-form-label">Ім'я латиницею:</label>
                <input type="text" id={`latinName-${travelersCounter}`} name="latinName" value={latinName} onChange={this.handleChange}
                  className={`checkout-form-input ${errors.latinName ? 'error' : ''}`} />
                {errors.latinName && <span className="error-message">{errors.latinName}</span>}
              </div>
            </div>
            <div className="checkout-form-row">
              <div className="checkout-form-group">
                <label htmlFor={`cyrrilicSurname-${travelersCounter}`} className="checkout-form-label">Прізвище кирилицею:</label>
                <input type="text" id={`cyrrilicSurname-${travelersCounter}`} name="cyrrilicSurname" value={cyrrilicSurname} onChange={this.handleChange}
                  autoComplete="last" className={`checkout-form-input ${errors.cyrrilicSurname ? 'error' : ''}`} />
                {errors.cyrrilicSurname && <span className="error-message">{errors.cyrrilicSurname}</span>}
              </div>
              <div className="checkout-form-group">
                <label htmlFor={`cyrrilicName-${travelersCounter}`} className="checkout-form-label">Ім'я кирилицею:</label>
                <input type="text" id={`cyrrilicName-${travelersCounter}`} name="cyrrilicName" value={cyrrilicName} onChange={this.handleChange}
                  autoComplete="first" className={`checkout-form-input ${errors.cyrrilicName ? 'error' : ''}`} />
                {errors.cyrrilicName && <span className="error-message">{errors.cyrrilicName}</span>}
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
            <div className="checkout-form-row">
              <div className="checkout-form-group">
                <label htmlFor="birthdate" className="checkout-form-label">Дата народження:</label>
                <input type="date" id="birthdate" name="birthdate" value={birthdate} onChange={this.handleChange}
                  className={`checkout-form-input ${errors.birthdate ? 'error' : ''}`}
                />
                {errors.birthdate && <span className="error-message">{errors.birthdate}</span>}
              </div>
            </div>
            <h2 className="checkout-form-title">Дані про документ</h2>
            <div className="checkout-form-row">
              <div className="checkout-form-group">
                <label className="checkout-form-label" htmlFor="series">Серія:</label>
                <input
                  className={`checkout-form-input ${errors.series ? 'error' : ''}`}
                  type="text"
                  id="series"
                  name="series"
                  value={series}
                  onChange={this.handleChange}
                />
                {errors.series && <span className="error-message">{errors.series}</span>}
              </div>
              <div className="checkout-form-group">
                <label className="checkout-form-label" htmlFor="number">Номер:</label>
                <input
                  className={`checkout-form-input ${errors.number ? 'error' : ''}`}
                  type="text"
                  id="number"
                  name="number"
                  value={number}
                  onChange={this.handleChange}
                />
                {errors.number && <span className="error-message">{errors.number}</span>}
              </div>
            </div>
            <div className="checkout-form-row">
              <div className="checkout-form-group">
                <label className="checkout-form-label" htmlFor="documentCreationDate">Дата видачі:</label>
                <input
                  className={`checkout-form-input ${errors.documentCreationDate ? 'error' : ''}`}
                  type="date"
                  id="documentCreationDate"
                  name="documentCreationDate"
                  value={documentCreationDate}
                  onChange={this.handleChange}
                />
                {errors.documentCreationDate && <span className="error-message">{errors.documentCreationDate}</span>}
              </div>
            </div>
            <div className={`checkout-form-buttons ${this.props.buttonStyle}`}>
              <button
                type="button"
                className="btn submit-button"
                onClick={() => this.props.onClickBack()}>Назад</button>
              <button
                type="submit"
                className="btn submit-button">Далі</button>
            </div>
          </form>
        </div>
      </div >
    );
  };
};
