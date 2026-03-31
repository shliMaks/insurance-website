import React, { Component } from 'react';
import { withRouter } from "react-router-dom";


class InsuranceCheckoutItem extends Component {
  constructor(props) {
    super(props);
  }



  render() {
    const { insurance, age, price, chosenAge, pilga } = this.props;
    const oranta = insurance.company == "oranta"

    return (
      <div className="insurance-checkout-gradient">
        <div className="insurance-item-checkout">
          <div className={`insurance-checkout-info${!oranta ? "-no-franchise" : ""}`}>
            <img
              className="insurance-company-checkout-logo-img"
              src={insurance.photo ? `/static/images${insurance.photo}` : ''} alt={insurance.photo} />
          </div>
          <div className="insurance-checkout-info">
            {age && <div className="chosen-franchise-text">Вік: {chosenAge}</div>}
            <div className="price-num">{pilga ? price / 2 : price} грн</div>
          </div>
        </div>
      </div>
    );
  }
}

export default withRouter(InsuranceCheckoutItem);
