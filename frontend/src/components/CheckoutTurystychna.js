import React, { Component } from 'react';
import Header from './Header';
import Footer from './Footer';
import CheckoutTraveler from './CheckoutTraveler'


export default class CheckoutTurystychna extends Component {
  constructor(props) {
    super(props);

    this.state = {
      showSubmitScreen: false,
      travelersData: [],

      formStyle: 'min-height-content',
      buttonStyle: '',
      travelersCounter: 1,
    };
  }

  componentDidMount() {
    const { 'passedArg': passedArg } = this.props.match.params;
    const url_split = passedArg.split('-');
    const insuranceId = url_split[0]
    const travelersAmount = url_split[1]

    this.setState({
      insuranceId: insuranceId,
      travelersAmount: travelersAmount,
      travelersData: Array.from({ length: travelersAmount }, () => ({}))
    });
  }

  handleNameFormData = (data) => {
    const { travelersAmount, travelersCounter } = this.state;

    this.setState((prevState) => {
      const updatedTravelersData = [...prevState.travelersData];
      updatedTravelersData[travelersCounter - 1] = { ...data };
      const newTravelersCounter = prevState.travelersCounter + 1;
      return { travelersData: updatedTravelersData, travelersCounter: newTravelersCounter };
    });

    if ((travelersCounter < travelersAmount) == false) {
      this.setState({
        showSubmitScreen: true,
        formStyle: '',
        buttonStyle: 'do-not-show'
      });
    };

    setTimeout(() => console.log(this.state.travelersData), 1000);
  };

  handleBackFirstForm = () => {
    this.props.history.push(`/turystychna`);
  }

  fetchAddTravelers() {
    const { travelersData, insuranceId } = this.state;

    const dataToSend = {
      insurance_id: insuranceId,
      travelersData: [...travelersData],
    };

    const csrfToken = document.cookie
      .split('; ')
      .find(row => row.startsWith('csrftoken='))
      ?.split('=')[1];

    fetch('/api/create-travelers-turystychna', {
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
  }


  render() {
    const {
      fetchResponse,
      fetchError,
      travelersCounter,
      travelersAmount,
      travelersData,
      formStyle,
      buttonStyle,
      showSubmitScreen,
    } = this.state;

    return (
      <div className="page-container">
        <Header />

        {!showSubmitScreen &&
          <CheckoutTraveler
            submitScreen={false}
            travelersCounter={travelersCounter}
            formData={travelersData}
            onSubmitData={this.handleNameFormData}
            onClickBack={() => this.handleBackFirstForm()}
            heightStyle={formStyle}
            buttonStyle={buttonStyle} />
        }

        {showSubmitScreen &&
          <div>
            {Array.from({ length: travelersAmount }, (_, index) => (
              <CheckoutTraveler
                key={index}
                submitScreen={true}
                formIndex={index}
                travelersCounter={travelersCounter}
                formData={travelersData[index]}
                onSubmitData={this.handleNameFormData}
                onClickBack={() => this.handleBackFirstForm()}
                heightStyle={formStyle}
                buttonStyle={buttonStyle} />
            ))}
            <div className={fetchResponse ? "do-not-show" : "checkout-content btn-padd"}>
              <button
                className="btn submit-button checkout-btn"
                onClick={() => this.fetchAddTravelers()}>
                Надіслати
              </button>
            </div>
          </div>}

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