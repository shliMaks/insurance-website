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
      showDocumentsForm: false,
      showSubmitScreen: false,

      carFormData: {},
      personalFormData: {},
      placeFormData: {},
      documentsFormData: {},
      allFormsData: {},

      formStyle: 'min-height-content',
      buttonStyle: '',

      insuranceId: null,
      chosenPilga: null,
      insuranceData: {},
      insurancePrice: null,
      company: null,
      chosenAgeFragment: null,
      ageStr: "",
    };
  }

  componentDidMount() {
    const { 'idAndPilga': idAndPilga } = this.props.match.params;
    const url_split = idAndPilga.split('-');
    const insuranceId = url_split[0];
    const chosenPilgaFragment = url_split[1];

    if (chosenPilgaFragment == 0) {
      this.setState({ chosenPilga: false });
    } else if (chosenPilgaFragment == 1) {
      this.setState({ chosenPilga: true });
    }

    this.setState({ insuranceId }, () => {
      this.fetchInsuranceData();
    });
  }

  fetchInsuranceData() {
    const { insuranceId } = this.state;

    fetch(`/api/get-osago-insurance-data?id=${insuranceId}`)
      .then((response) => response.json())
      .then((data) => {
        this.setState({
          insuranceData: data,
          allFormsData: data,
          company: data.company,
          insurancePrice: data.price,
        }, () => {
          data.company == "oranta" && this.findInsurancePrice()
        });
        console.log(data);
      })
      .catch((error) => {
        console.log(error);
      });
  }

  findInsurancePrice = () => {
    const { 'idAndPilga': idAndPilga } = this.props.match.params;
    const url_split = idAndPilga.split('-');
    const chosenAgeFragment = url_split[2];
    this.setState({ chosenAgeFragment: chosenAgeFragment })
    if (chosenAgeFragment == 0) {
      this.setState({
        insurancePrice: this.state.insuranceData.first_age,
        ageStr: "від 30 до 76"
      });
    } else if (chosenAgeFragment == 1) {
      this.setState({
        insurancePrice: this.state.insuranceData.second_age,
        ageStr: "від 23 до 76"
      });
    } else if (chosenAgeFragment == 2) {
      this.setState({
        insurancePrice: this.state.insuranceData.third_age,
        ageStr: "Без обмежень"
      });
    }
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
      showPlaceForm: false,
      showDocumentsForm: true,

      placeFormData: data,
      allFormsData: { ...prevState.allFormsData, ...data },
    }));
  };

  handleDocumentsFormData = (data) => {
    this.setState((prevState) => ({
      showCarForm: true,
      showPersonalForm: true,
      showPlaceForm: true,
      showSubmitScreen: true,

      documentsFormData: data,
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

    if (dataToSend.errors) delete dataToSend.errors
    if (this.state.chosenPilga == false) {
      dataToSend.privilege = "нема пільги"
    } else if (this.state.chosenPilga == true) {
      dataToSend.privilege = "є пільга"
    }
    console.log
    dataToSend.age = this.state.ageStr

    console.log(dataToSend);

    const csrfToken = document.cookie
      .split('; ')
      .find(row => row.startsWith('csrftoken='))
      ?.split('=')[1];

    fetch('/api/create-customer-info-osago', {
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
    const {
      insuranceData,
      insurancePrice,
      company,
      ageStr,
      chosenPilga,
      fetchResponse,
      fetchError,
    } = this.state;

    return (
      <div className="page-container">
        <Header />
        {this.state.showCarForm && (<CheckoutCar
          formData={this.state.carFormData}
          osago={true}
          insuranceType="osago"
          onSubmitData={this.handleCarFormData}
          onClickBack={() => this.handleBackFirstForm()}
          heightStyle={this.state.formStyle}
          buttonStyle={this.state.buttonStyle} />)}

        {this.state.showPersonalForm && (<CheckoutPersonal
          formData={this.state.personalFormData}
          onSubmitData={this.handlePersonalFormData}
          onClickBack={() => this.handleBackForm('showCarForm', 'showPersonalForm')}
          heightStyle={this.state.formStyle}
          city={this.state.carFormData.city}
          buttonStyle={this.state.buttonStyle} />)}

        {this.state.showPlaceForm && (<CheckoutPlace
          formData={this.state.placeFormData}
          onSubmitData={this.handlePlaceFormData}
          onClickBack={() => this.handleBackForm('showPersonalForm', 'showPlaceForm')}
          heightStyle={this.state.formStyle}
          buttonStyle={this.state.buttonStyle} />)}

        {this.state.showDocumentsForm && (<CheckoutDocuments
          formData={this.state.documentsFormData}
          onSubmitData={this.handleDocumentsFormData}
          onClickBack={() => this.handleBackForm('showPlaceForm', 'showDocumentsForm')}
          heightStyle={this.state.formStyle}
          buttonStyle={this.state.buttonStyle} />)}

        {this.state.showSubmitScreen && (
          <div>
            <div className="checkout-content insurance-checkout-padd">
              <InsuranceCheckoutItem
                key={insuranceData.id}
                insurance={insuranceData}
                pilga={chosenPilga}
                price={insurancePrice}
                chosenAge={ageStr}
                age={company == "oranta"}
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