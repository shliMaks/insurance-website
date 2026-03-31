import React, { Component } from 'react';
import Header from './Header';
import Footer from './Footer';
import CheckoutCar from './CheckoutCar';
import CheckoutPersonal from './CheckoutPersonal';
import CheckoutPlace from './CheckoutPlace';
import CheckoutDocuments from './CheckoutDocuments';
import InsuranceCheckoutItem from './InsuranceCheckoutItem';


export default class CheckoutOsago extends Component {
  constructor(props) {
    super(props);

    this.state = {
      showCarForm: true,
      showPersonalForm: false,
      showPlaceForm: false,
      showSubmitScreen: false,

      carFormData: {},
      personalFormData: {},
      placeFormData: {},
      allFormsData: {},

      formStyle: 'min-height-content',
      buttonStyle: '',

      insuranceId: null,
      insuranceData: {},
      insurancePrice: null,
    };
  }

  componentDidMount() {
    const { 'id': insuranceId } = this.props.match.params;

    this.setState({ insuranceId }, () => {
      this.fetchInsuranceData();
    });
  }

  fetchInsuranceData() {
    const { insuranceId } = this.state;

    fetch(`/api/get-zelena-karta-insurance-data?id=${insuranceId}`)
      .then((response) => response.json())
      .then((data) => {
        this.setState({
          insuranceData: data,
          allFormsData: data,
          insurancePrice: data.price,
        });
        console.log(data);
      })
      .catch((error) => {
        console.log(error);
      });
  }

  handleCarFormData = (data) => {
    this.setState((prevState) => ({
      showCarForm: false,
      showPersonalForm: true,

      carFormData: data,
      allFormsData: { ...prevState.allFormsData, ...data },
    }));
  };

  handlePersonalFormData = (data) => {
    this.setState((prevState) => ({
      showPersonalForm: false,
      showPlaceForm: true,

      personalFormData: data,
      allFormsData: { ...prevState.allFormsData, ...data },
    }));
  };

  handlePlaceFormData = (data) => {
    this.setState((prevState) => ({
      showCarForm: true,
      showPersonalForm: true,
      showSubmitScreen: true,

      placeFormData: data,
      allFormsData: { ...prevState.allFormsData, ...data },

      formStyle: '',
      buttonStyle: 'do-not-show',
    }), () => {
      console.log('Updated allFormsData 3:', this.state.allFormsData);
    });
  };

  handleBackForm(formToShow, formToHide) {
    this.setState({
      [formToShow]: true,
      [formToHide]: false,
    });
  };

  handleBackFirstForm = () => {
    this.props.history.push(`/osago`);
  }

  fetchAllData() {
    const { allFormsData } = this.state;
    const dataToSend = { ...allFormsData };

    console.log(dataToSend);

    const csrfToken = document.cookie
      .split('; ')
      .find(row => row.startsWith('csrftoken='))
      ?.split('=')[1];

    fetch('/api/create-customer-info-zelena-karta', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-CSRFToken': csrfToken,
      },
      body: JSON.stringify(dataToSend),
      credentials: 'include'
    })
      .then((response) => response.json())
      .then((data) => {
        this.setState({ fetchResponse: data.message });
      })
      .catch((error) => {
        this.setState({ fetchError: error.message });
      });
  };


  render() {
    const { insuranceData, insurancePrice, fetchResponse, fetchError } = this.state;

    return (
      <div className="page-container">
        <Header />
        {this.state.showCarForm && (<CheckoutCar
          formData={this.state.carFormData}
          osago={false}
          insuranceType="zelena-karta"
          onSubmitData={this.handleCarFormData}
          onClickBack={() => this.handleBackFirstForm()}
          heightStyle={this.state.formStyle}
          buttonStyle={this.state.buttonStyle} />)}

        {this.state.showPersonalForm && (<CheckoutPersonal
          formData={this.state.personalFormData}
          insuranceType="zelena-karta"
          onSubmitData={this.handlePersonalFormData}
          onClickBack={() => this.handleBackForm('showCarForm', 'showPersonalForm')}
          heightStyle={this.state.formStyle}
          city={this.state.carFormData.city}
          buttonStyle={this.state.buttonStyle} />)}

        {this.state.showPlaceForm && (<CheckoutPlace
          formData={this.state.placeFormData}
          insuranceType="zelena-karta"
          onSubmitData={this.handlePlaceFormData}
          onClickBack={() => this.handleBackForm('showPersonalForm', 'showPlaceForm')}
          heightStyle={this.state.formStyle}
          buttonStyle={this.state.buttonStyle} />)}

        {this.state.showSubmitScreen && (
          <div>
            <div className="checkout-content insurance-checkout-padd">
              <InsuranceCheckoutItem
                key={insuranceData.id}
                insurance={insuranceData}
                pilga={false}
                price={insurancePrice}
                chosenAge=""
                age={false}
              />
            </div>
            <div className={fetchResponse ? "do-not-show" : "checkout-content btn-padd"}>
              <button
                className="btn submit-button checkout-btn"
                onClick={() => this.fetchAllData()}>
                Надіслати
              </button>
            </div>
          </div>)}

        {fetchResponse && (
          <div className="checkout-content checkout-padd">
            <div className="insurance-checkout-gradient">
              <div className="insurance-item-checkout">
                <pre className="insurance-info-description">{fetchResponse}</pre>
              </div>
            </div>
          </div>
        )}

        {fetchError && (
          <div className="checkout-content checkout-padd">
            <div className="insurance-checkout-gradient">
              <div className="insurance-item-checkout">
                <h3 className="insurance-info-title" style={{ color: '#d9534f' }}>Помилка:</h3>
                <p className="insurance-info-description">{fetchError}</p>
              </div>
            </div>
          </div>
        )}

        <Footer />
      </div >
    );
  };
};