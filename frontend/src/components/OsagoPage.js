import React, { Component } from "react";
import Header from "./Header";
import Footer from "./Footer";
import Text from "./Text";
import MainImage from "./MainImage";
import SelectOptionCity from "./CityOption";
import InsuranceItem from "./InsuranceItem";
import { __esModule } from "react-router-dom/cjs/react-router-dom.min";


export default class HomePage extends Component {
  constructor(props) {
    super(props);

    this.state = {
      cities: [],
      cars: [],
      insurances: [],
      zones: [],
      selectedOptionCar: 'Legkovi avtomobili',
      selectedOptionCharacteristics: 'do1600',
      selectedOptionCity: 'Kiyiv',
      selectedOptionPrivilege: false,
      error: null,
      countPrivilege: true,
      showInsurances: false,
      texts: [],
      showText: false,
    };
  }

  componentDidMount() {
    this.fetchCitiesData();
    this.fetchCarsData("Legkovi avtomobili");
    this.cityToZone()
    this.fetchText()
  };

  fetchText() {
    fetch("/api/get-text?insurance_type=osago")
      .then((response) => response.json())
      .then((data) => {
        this.setState({ texts: data, showText: true });
      })
      .catch((error) => {
        this.setState({ error: 'Network error or invalid API endpoint.' });
      });
  }

  handleChangeCar = (event) => {
    this.setState({ selectedOptionCar: event.target.value });
    this.fetchCarsData(event.target.value).then(() => this.changeCharacteristics());
  };

  handleChangeCharacteristics = (event) => {
    this.setState({ selectedOptionCharacteristics: event.target.value });
  };

  changeCharacteristics() {
    this.state.selectedOptionCharacteristics = this.state.cars[0].latin_characteristics
  }

  handleChangeCity = (event) => {
    this.setState({ selectedOptionCity: event.target.value }, () => this.cityToZone());
  };

  handleChangePrivilege = (event) => {
    const check = !this.state.selectedOptionPrivilege;
    this.setState({ selectedOptionPrivilege: check });
  };

  fetchCitiesData() {
    fetch("/api/cities")
      .then((response) => response.json())
      .then((data) => {
        this.setState({ cities: data });
      })
      .catch((error) => {
        this.setState({ error: 'Network error or invalid API endpoint.' });
      });
  };

  fetchCarsData(car_type) {
    return fetch("/api/get-car?car=" + car_type)
      .then((response) => response.json())
      .then((data) => {
        this.setState({ cars: data });
      })
      .catch((error) => {
        this.setState({ error: 'Network error or invalid API endpoint.' });
      });
  }

  cityToZone() {
    fetch(`api/get-zone?city=${this.state.selectedOptionCity}`)
      .then((response) => response.json())
      .then((data) => {
        this.setState({ zones: data });
        console.log(data);
      })
      .catch((error) => {
        this.setState({ error: 'Network error or invalid API endpoint.' });
      });

  }

  handleSubmit = (event) => {
    event.preventDefault();
    this.fetchInsuranceData();
  };

  fetchInsuranceData() {
    const { selectedOptionCar, selectedOptionCharacteristics, zones } = this.state;
    let allInsurances = [];
    const companies = ['oranta', 'persha', 'interpolis', 'euroins', 'kniazha', 'uniqa', 'pzu']
    let myCharacteristics = selectedOptionCharacteristics

    this.setState({ countPrivilege: true, showInsurances: true })
    if (selectedOptionCar == "Legkovi avtomobili") {
      if (selectedOptionCharacteristics[0] === "2") {
        if (selectedOptionCharacteristics == "2501-3000") {
          this.setState({ countPrivilege: false })
        }
        myCharacteristics = "2001-3000"
      } else if (selectedOptionCharacteristics == "ponad3000") {
        this.setState({ countPrivilege: false })
      }
    }

    companies.map((company) => {
      const url = `/api/get-osago-insurance` +
        `?car=${selectedOptionCar}` +
        `&characteristics=${myCharacteristics}` +
        `&zone=${zones[company]}` +
        `&company=${company}`;

      fetch(url)
        .then((response) => {
          if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
          }
          return response.json();
        })
        .then((data) => {
          if (!Array.isArray(data)) {
            throw new Error('Received data is not iterable');
          }
          allInsurances = [...allInsurances, ...data];
          this.setState({ insurances: allInsurances });
        })
        .catch((error) => {
          console.error(`Error fetching data for company: ${company}:`, error.message);
        });
    });
  }


  render() {
    const { cities,
      insurances,
      selectedOptionPrivilege,
      countPrivilege,
      showInsurances,
      showText,
      texts
    } = this.state;

    return (
      <div className="page-container">
        <Header />
        <main className="home-page">
          <MainImage h1Text="Страхування автомобіля"
            h2Text="Купити поліс автоцивілки, порівняти ціни, дізнатися умови та купити поліс 10+ страхових компаній" />
          <form className="main-content-form" onSubmit={this.handleSubmit}>
            <label className="form-label">
              <div className="form-label-text">Транспортний засіб:</div>
              <select id="options" value={this.state.selectedOptionCar} onChange={this.handleChangeCar}>
                <option value="Legkovi avtomobili">Легковий автомобіль</option>
                <option value="Avtobusi">Автобус</option>
                <option value="Vantazhni avtomobili">Вантажний автомобіль</option>
                <option value="Motocikli">Мотоцикл</option>
              </select>
            </label>
            <label className="form-label">
              <div className="form-label-text">Об'єм двигуна:</div>
              <select id="volume"
                value={this.state.selectedOptionCharacteristics}
                onChange={this.handleChangeCharacteristics}>
                {
                  this.state.cars.map((car) =>
                    <option key={car.latin_characteristics}
                      value={car.latin_characteristics}
                    >{car.cyrrilic_characteristics}</option>)
                }
              </select>
            </label>
            <label className="form-label">
              <div className="form-label-text">Місце прописки:</div>
              <select id="city"
                value={this.state.selectedOptionCity}
                onChange={this.handleChangeCity}>
                {cities.map((city) => <SelectOptionCity key={city.id} city={city} />)}
              </select>
            </label>
            <label className="form-label form-checkbox-label"
              value={this.state.selectedOptionPrivilege}
              onChange={this.handleChangePrivilege}>
              Пільга
              <input id="privilege"
                type="checkbox"
                className="form-label form-checkbox" />
            </label>
            <button
              className="main-content-form-button"
              type="submit">
              Розрахувати вартість
            </button>
          </form>
          <div className={showInsurances ? "no-margin-first-child" : "do-not-show"}>
            {insurances.map((insurance) => (
              < InsuranceItem
                key={insurance.id}
                insurance={insurance}
                company={insurance.company}
                pilga={selectedOptionPrivilege}
                countPrivilege={countPrivilege}
                url="osago" />))}
          </div>
          <div className="main-texts no-left-padding-texts no-right-padding-texts">
            {showText &&
              (texts.map((text) =>
                (< Text key={text.id} photoNum={text.id} text={text} date={text.date} />)))}
          </div>
        </main >
        <Footer />
      </div >
    );
  };
};
