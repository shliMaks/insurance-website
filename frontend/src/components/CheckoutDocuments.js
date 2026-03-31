import React, { Component } from 'react';
import CheckoutButtons from './CheckoutButtons';

export default class CheckoutDocuments extends Component {
  constructor(props) {
    super(props);

    this.state = {
      seriesOrUnsrText: 'Серія:',

      document: props.formData.document || 'passport',
      ipn: props.formData.ipn || '',
      number: props.formData.number || '',
      seriesOrUnsr: props.formData.seriesOrUnsr || '',
      creationDate: props.formData.creationDate || '',
      recievingPlace: props.formData.recievingPlace || '',

      errors: {
        document: '',
        ipn: '',
        number: '',
        seriesOrUnsr: '',
        creationDate: '',
        recievingPlace: '',
      },
    };
  }

  handleChange = (e) => {
    const { name, value } = e.target;
    this.setState({ [name]: value });
  };

  handleChangeDocument = (e) => {
    const { name, value } = e.target;
    this.setState({ [name]: value, seriesOrUnsrText: "Серія:" });
    if (value == "idCard") {
      this.setState({ seriesOrUnsrText: "УНЗР:" });
    }
  };

  validateForm = () => {
    let errors = {};
    const { ipn, recievingPlace } = this.state;

    if (!recievingPlace) {
      errors.recievingPlace = 'Це поле обов\'язкове.';
    }

    if (!ipn) {
      errors.ipn = "Це поле обов\'язкове.";
    } else if (!/^\d{10}$/.test(ipn)) {
      errors.ipn = "ІПН має містити рівно 10 цифр.";
    }

    return errors;
  };

  handleBack() {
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
    const { document, ipn, number, seriesOrUnsr, creationDate, recievingPlace, errors } = this.state;

    return (
      <div className={`checkout-content ${this.props.heightStyle}`}>
        <div className="checkout-form-container">
          <h2 className="checkout-form-title">Дані про документ</h2>
          <form onSubmit={this.handleSubmit} className="checkout-custom-form">
            <div className="checkout-form-row">
              <div className="checkout-form-group">
                <label className="checkout-form-label" htmlFor="document">Документ:</label>
                <select
                  className={`checkout-form-input ${errors.document ? 'error' : ''}`}
                  id="document"
                  name="document"
                  value={document}
                  onChange={this.handleChangeDocument}
                >
                  <option value="passport">Паспорт</option>
                  <option value="idCard">ID карта</option>
                  <option value="driversLicense">Посвідчення водія</option>
                  <option value="elderyLicense">Пенсійне (чи інший пільговий документ)</option>
                </select>
                {errors.document && <span className="error-message">{errors.document}</span>}
              </div>
              <div className="checkout-form-group">
                <label className="checkout-form-label" htmlFor="seriesOrUnsr">{this.state.seriesOrUnsrText}</label>
                <input
                  className={`checkout-form-input ${errors.seriesOrUnsr ? 'error' : ''}`}
                  type="text"
                  id="seriesOrUnsr"
                  name="seriesOrUnsr"
                  value={seriesOrUnsr}
                  onChange={this.handleChange}
                />
                {errors.seriesOrUnsr && <span className="error-message">{errors.seriesOrUnsr}</span>}
              </div>
            </div>
            <div className="checkout-form-row">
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
              <div className="checkout-form-group">
                <label className="checkout-form-label" htmlFor="creationDate">Дата видачі:</label>
                <input
                  className={`checkout-form-input ${errors.creationDate ? 'error' : ''}`}
                  type="date"
                  id="creationDate"
                  name="creationDate"
                  value={creationDate}
                  onChange={this.handleChange}
                />
                {errors.creationDate && <span className="error-message">{errors.creationDate}</span>}
              </div>
            </div>
            <div className="checkout-form-row">
              <div className="checkout-form-group">
                <label className="checkout-form-label" htmlFor="recievingPlace">Ким виданий:</label>
                <input
                  className={`checkout-form-input ${errors.recievingPlace ? 'error' : ''}`}
                  type="text"
                  id="recievingPlace"
                  name="recievingPlace"
                  value={recievingPlace}
                  onChange={this.handleChange}
                />
                {errors.recievingPlace && <span className="error-message">{errors.recievingPlace}</span>}
              </div>
              <div className="checkout-form-group">
                <label className="checkout-form-label" htmlFor="ipn">ІПН:</label>
                <input
                  className={`checkout-form-input ${errors.ipn ? 'error' : ''}`}
                  type="text"
                  id="ipn"
                  name="ipn"
                  value={ipn}
                  onChange={this.handleChange}
                />
                {errors.ipn && <span className="error-message">{errors.ipn}</span>}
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