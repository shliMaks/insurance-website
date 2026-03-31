import React, { Component } from 'react';
import { withRouter } from "react-router-dom";


class InsuranceItem extends Component {
  constructor(props) {
    super(props);

    this.state = {
      insurance: this.props.insurance,
      price: this.props.insurance.price,
      company: this.props.insurance.company,
      insuranceId: this.props.insurance.id,
      oranta: this.props.company == "oranta",

      backgroundStyle: {},
      description: "",
    };
  }

  componentDidMount() {
    if (this.state.company == "oranta" && this.props.url == "osago") {
      this.updateBackgroundStyle();
      window.addEventListener('resize', this.updateBackgroundStyle);
      this.setState({ price: this.state.insurance.first_age });
    }

    this.fetchDescription()
  }

  fetchDescription() {
    const { company } = this.state;
    return fetch("/api/get-insurance-description?company=" + company)
      .then((response) => response.json())
      .then((data) => {
        this.setState({ description: data.description });
      })
      .catch((error) => {
        this.setState({ error: 'Network error or invalid API endpoint.' });
      });
  }

  componentWillUnmount() {
    if (this.props.company == "oranta") {
      window.removeEventListener('resize', this.updateBackgroundStyle);
    }
  }

  updateBackgroundStyle = () => {
    if (this.state.company == "oranta") {
      if (window.innerWidth <= 588) {
        const { insurance } = this.state;
        this.setState({
          backgroundStyle: { backgroundImage: `url(static/images${insurance.photo})` },
        });
      } else {
        this.setState({ backgroundStyle: {} });
      }
    }
  }

  handleChangeAge = (event) => {
    this.setState({ price: event.target.value, AgeId: event.target.id });
  }

  handleClick = (event) => {
    event.preventDefault();

    const { insuranceId } = this.state;
    const { countPrivilege, url } = this.props;
    let pilga = +this.props.pilga
    let age = ""
    if (this.props.url == "osago") {
      if (this.state.company == "oranta") {
        if (this.state.price == this.state.insurance.first_age) {
          age = `-0`
        } else if (this.state.price == this.state.insurance.second_age) {
          age = `-1`
        } else if (this.state.price == this.state.insurance.third_age) {
          age = `-2`
        }
      }
      if (!countPrivilege) {
        pilga = "0"
      }
      this.props.history.push(`/checkout-${url}/${insuranceId}-${pilga}${age}`);
    } else if (this.props.url == "zelena-karta") {
      this.props.history.push(`/checkout-${url}/${insuranceId}`)
    }
  }

  render() {
    const { insurance, pilga, url, countPrivilege } = this.props;
    const { insuranceId, price, company, backgroundStyle, description, oranta } = this.state;

    return (
      <div className="insurance-gradient">
        <div className={`insurance-item${!oranta ? "-no-franchise" : ""}`} style={backgroundStyle}>
          <div className={`insurance-company-logo${!oranta ? "-no-franchise" : ""}`}>
            <img className={`insurance-company-logo-img${!oranta ? "-no-franchise" : ""}`}
              src={`/static/images${insurance.photo}`}
              alt={company} />
          </div>
          {(url == "osago" && oranta) &&
            <div className="radio-switch">
              <div className="radio-switch-content">
                <div className="franchise-text">Вік водія (водіїв):</div>
                <label>
                  <input type="radio" name={`switch-${insuranceId}`} id={`${insuranceId}-0`}
                    value={insurance.first_age}
                    onChange={this.handleChangeAge}
                    checked={price == insurance.first_age} />
                  <span className="franchise-choice">від 30 до 76</span>
                </label>
                <label>
                  <input type="radio" name={`switch-${insuranceId}`} id={`${insuranceId}-1`}
                    value={insurance.second_age}
                    onChange={this.handleChangeAge}
                    checked={price == insurance.second_age} />
                  <span className="franchise-choice">від 23 до 76</span>
                </label>
                <label>
                  <input type="radio" name={`switch-${insuranceId}`} id={`${insuranceId}-2`}
                    value={insurance.third_age}
                    onChange={this.handleChangeAge}
                    checked={price == insurance.third_age} />
                  <span className="franchise-choice">без обмежень віку</span>
                </label>
              </div>
            </div>
          }
          {!(url == "osago" && oranta) &&
            <div className={`about-company${!oranta ? "-no-franchise" : ""}`}>
              <p>{description}</p>
            </div>
          }
          <div className="price">
            <div className="price-num">
              <p>{(pilga && countPrivilege) ? price / 2 : price} грн</p>
            </div>
            <button
              className="submit-button insurance-button"
              type="submit"
              onClick={this.handleClick}>Оформити</button>
          </div>
        </div>
      </div>
    );
  }
}


export default withRouter(InsuranceItem);
