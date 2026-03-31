import React, { Component } from "react";
import Header from "./Header";
import Footer from "./Footer";
import Text from "./Text";
import MainImage from "./MainImage";


export default class PhoneCallPage extends Component {
  constructor(props) {
    super(props);

    this.state = {
      texts: [],
      showText: false,
    };

  }

  componentDidMount() {
    this.fetchText();
  }

  fetchText() {
    fetch("/api/get-text?insurance_type=neshchasnyi-vypadok")
      .then((response) => response.json())
      .then((data) => {
        this.setState({ texts: data, showText: true });
      })
      .catch((error) => {
        this.setState({ error: 'Network error or invalid API endpoint.' });
      });
  }

  render() {
    const { texts, showText } = this.state;

    return (
      <div className="page-container">
        <Header />
        <main className="home-page">
          <div className="main-content-image">
            <MainImage h1Text="Нещасний випадок"
              h2Text="Купити страхування від нещасних випадків від 10+ надійних страхових компаній України" />
            <div className="main-texts main-texts-top-padding no-left-padding-texts no-right-padding-texts">
              {showText &&
                (texts.map((text) =>
                  (<Text key={text.id} photoNum={text.id} text={text} date={text.date} />)))}
            </div>
          </div>
        </main >
        <Footer />
      </div >
    );
  };
};
