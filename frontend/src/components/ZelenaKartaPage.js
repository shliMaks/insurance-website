import React, { Component } from "react";
import Header from "./Header";
import Footer from "./Footer";
import Text from "./Text";
import MainImage from "./MainImage";
import InsuranceItem from "./InsuranceItem"


export default class HomePage extends Component {
  constructor(props) {
    super(props);

    this.state = {
      car: 'Legkovi avtomobili',
      duration: '15d',
      country: 'europe',

      insurances: [],
      showInsurances: false,
      texts: [],
      showText: false,
    };
  }

  componentDidMount() {
    this.fetchText()
  };

  fetchText() {
    fetch("/api/get-text?insurance_type=zelena-karta")
      .then((response) => response.json())
      .then((data) => {
        console.log(data)
        this.setState({ texts: data, showText: true });
      })
      .catch((error) => {
        this.setState({ error: 'Network error or invalid API endpoint.' });
      });
  }

  handleChange = (e) => {
    const { name, value } = e.target;
    this.setState({ [name]: value });
  };

  handleSubmit = (event) => {
    event.preventDefault();
    this.fetchInsuranceData();
  };

  fetchInsuranceData() {
    const { car, duration } = this.state;
    const url = `/api/get-zelena-karta-insurance` +
      `?car=${car}` +
      `&duration=${duration}`

    fetch(url)
      .then((response) => response.json())
      .then((data) => {
        this.setState({ insurances: data, showInsurances: true });
      })
      .catch((error) => {
        this.setState({ error: 'Network error or invalid API endpoint.' });
      });
  };


  render() {
    const { insurances, showInsurances, texts, showText } = this.state;

    return (
      <div className="page-container">
        <Header />
        <main className="home-page">
          <MainImage h1Text="Зелена карта"
            h2Text="Оформити зелену карту, порівняти ціни, дізнатися умови та купити поліс 10+ страхових компаній" />
          <form className="main-content-form" onSubmit={this.handleSubmit}>
            <label className="form-label">
              <div className="form-label-text">Транспортний засіб:</div>
              <select id="options" name="car" value={this.state.selectedOptionCar}
                onChange={this.handleChange}>
                <option value="Legkovi avtomobili">Легкове авто (до 9 чол., заг масою до 3.5т)</option>
                <option value="Motocikli">Мотоцикл</option>
                <option value="Vantazhni avtomobili">Вантажне авто</option>
                <option value="Avtobusi">Автобус</option>
                <option value="Prychep">Причеп</option>
              </select>
            </label>
            <label className="form-label">
              <div className="form-label-text">Термін дії:</div>
              <select id="volume" name="duration" value={this.state.duration} onChange={this.handleChange}>
                <option value="15d">15 днів</option>
                {Array.from({ length: 11 }, (_, index) => {
                  const monthValue = index + 1;
                  const label = monthValue === 1 ? `${monthValue} місяць`
                    : monthValue <= 4 ? `${monthValue} місяці`
                      : `${monthValue} місяців`
                  return (<option key={monthValue} value={`${monthValue}m`}>{label}</option>)
                })}
                <option value="1y">1 рік</option>
              </select>
            </label>
            <label className="form-label">
              <div className="form-label-text">Територія подорожі:</div>
              <select id="country" name="country" autoComplete="region" value={this.state.country}
                onChange={this.handleChange}>
                <option value="europe">Європа</option>
                <option value="azerbaijan-moldova">Азербайджан, Молдова</option>
              </select>
            </label>
            <button
              className="main-content-form-button"
              type="submit">
              Розрахувати вартість
            </button>
          </form>
          <div className={showInsurances ? "no-margin-first-child" : "do-not-show"}>
            {insurances.map((insurance) =>
              <InsuranceItem
                key={insurance.id}
                insurance={insurance}
                age={false}
                url="zelena-karta" />)}
          </div>
          <div className="main-texts no-left-padding-texts no-right-padding-texts">
            {showText && (texts.map((text) =>
              (< Text key={text.id} photoNum={text.id} text={text} date={text.date} />)))}
          </div>
        </main >
        <Footer />
      </div >
    );
  };
};
