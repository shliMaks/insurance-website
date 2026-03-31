import React, { Component } from "react";
import HomePage from "./HomePage";
import OsagoPage from "./OsagoPage";
import CheckoutOsago from "./CheckoutOsago";
import ZelenaKartaPage from "./ZelenaKartaPage";
import CheckoutZelenaKarta from "./CheckoutZelenaKarta";
import TurystychnaPage from "./TurystychnaPage";
import CheckoutTurystychna from "./CheckoutTurystychna";
import VypadokPage from "./VypadokPage";
import PhoneCallPage from "./PhoneCallPage";
import { BrowserRouter as Router, Switch, Route } from "react-router-dom";

export default class RouterPage extends Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <Router>
        <Switch>
          <Route exact path="/" component={HomePage} />
          <Route exact path="/osago" component={OsagoPage} />
          <Route exact path="/zelena-karta" component={ZelenaKartaPage} />
          <Route exact path="/turystychna" component={TurystychnaPage} />
          <Route exact path="/neshchasnyi-vypadok" component={VypadokPage} />
          <Route exact path="/phone-call" component={PhoneCallPage} />
          <Route exact path="/checkout-osago/:idAndPilga" component={CheckoutOsago} />
          <Route exact path="/checkout-zelena-karta/:id" component={CheckoutZelenaKarta} />
          <Route exact path="/checkout-turystychna/:passedArg" component={CheckoutTurystychna} />
        </Switch>
      </Router >
    );
  }
}
