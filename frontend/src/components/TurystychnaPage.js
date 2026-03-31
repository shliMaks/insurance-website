import React, { Component } from "react";
import Header from "./Header";
import Footer from "./Footer";
import Text from "./Text";
import MainImage from "./MainImage";

export default class TurystychnaPage extends Component {
  constructor(props) {
    super(props);

    this.state = {
      countries: 'Весь світ',
      duration: '',
      onetime: true,
      sport: false,
      activeHoliday: false,

      texts: [],
      showText: false,
      travelersAmount: 1,
    };
    this.isMountedComponent = false;
  }

  componentDidMount() {
    this.isMountedComponent = true;
    this.fetchText()
  };

  componentWillUnmount() {
    this.isMountedComponent = false;
  }

  fetchText() {
    fetch("/api/get-text?insurance_type=turystychna")
      .then((response) => response.json())
      .then((data) => {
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

  handleChangeCheckbox = (e) => {
    const { name, checked } = e.target;
    this.setState({ [name]: checked });
  };

  handleSubmit = async (event) => {
    event.preventDefault();
    const { travelersAmount, duration } = this.state;

    if (!duration) {
      alert("Оберіть тривалість поїздки");
      return;
    }
    if (!travelersAmount) {
      alert("Введіть кількість подорожуючих");
      return;
    }
    if (travelersAmount > 4) {
      alert("Максимальна кількість подорожуючих - 4");
      return;
    }
    const insuranceId = await this.fetchCreateInsurance();  // Wait for ID

    if (insuranceId) {
      this.props.history.push(`/checkout-turystychna/${insuranceId}-${travelersAmount}`);
    } else {
      alert("Помилка створення страхування. Спробуйте ще раз.");
    }
  };

  async fetchCreateInsurance() {
    const dataToSend = { ...this.state };

    const csrfToken = document.cookie
      .split('; ')
      .find(row => row.startsWith('csrftoken='))
      ?.split('=')[1];

    try {
      const response = await fetch('/api/create-customer-info-turystychna', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRFToken': csrfToken,
        },
        body: JSON.stringify(dataToSend),
        credentials: 'include',
      });

      const data = await response.json();

      if (this.isMountedComponent) {
        const insuranceId = data.insurance_id;
        this.setState({ insuranceId });
        console.log(data);
        return insuranceId;
      }
    } catch (error) {
      if (this.isMountedComponent) {
        this.setState({ fetchError: error.message });
      }
      return null;
    }
  }


  render() {
    const {
      texts,
      showText,
      duration,
      countries,
      travelersAmount,
      onetime,
      sport,
      activeHoliday,
    } = this.state;

    return (
      <div className="page-container">
        <Header />
        <main className="home-page">
          <MainImage h1Text="Туристичне страхування"
            h2Text="Оформити туристичне страхуваня, порівняти ціни, дізнатися умови та купити поліс 10+ страхових компаній" />
          <form className="main-content-form" onSubmit={this.handleSubmit}>
            <label className="form-label">
              <div className="form-label-text">Країни:</div>
              <select id="countries" name="countries"
                value={countries} onChange={this.handleChange}>
                <option value="Весь світ">Весь світ</option>
                <option value="Країни Європи (крім Болгарії)">Країни Європи (крім Болгарії)</option>
                <option value="Країни Європи (в т.ч. Болгарія), країни СНД (в т.ч. Грузія), Туреччина">Країни Європи (в т.ч. Болгарія), країни СНД (в т.ч. Грузія), Туреччина</option>
                <option value="Весь світ (крім США, Канади, Японії, Австралії)">Весь світ (крім США, Канади, Японії, Австралії)</option>
              </select>
            </label>
            <label className="form-label">
              <div className="form-label-text">Тривалість поїздки, днів:</div>
              <input type="text" id="duration" name="duration" value={duration} onChange={this.handleChange}
                className="checkout-form-input" />
            </label>
            <label className="form-label form-checkbox-label mid-checkbox">
              Одноразова
              <input id="onetime" type="checkbox" name="onetime"
                value={onetime}
                className="form-label form-checkbox"
                onChange={this.handleChangeCheckbox}
                checked={this.state.onetime} />
            </label>
            <label className="form-label form-checkbox-label">
              Спорт
              <input id="sport" type="checkbox" name="sport"
                value={sport}
                className="form-label form-checkbox"
                onChange={this.handleChangeCheckbox}
                checked={this.state.sport} />
            </label>
            <label className="form-label form-checkbox-label long-checkbox">
              Активний відпочинок
              <input id="activeHoliday" type="checkbox" name="activeHoliday"
                value={activeHoliday}
                className="form-label form-checkbox"
                onChange={this.handleChangeCheckbox}
                checked={this.state.activeHoliday} />
            </label>
            <label className="form-label ultra-long-input">
              <div className="form-label-text">Кількість подорожуючих, не більше 4:</div>
              <input type="text" id="travelersAmount" name="travelersAmount" value={travelersAmount} onChange={this.handleChange}
                className="checkout-form-input" />
            </label>
            <button
              className="main-content-form-button"
              type="submit">
              Перейти до введення персональних даних
            </button>
          </form>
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
