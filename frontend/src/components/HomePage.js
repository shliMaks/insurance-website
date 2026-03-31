import React, { Component } from "react";
import Header from "./Header";
import Footer from "./Footer";
import Service from "./Service";
import MainImage from "./MainImage";


export default class HomePage extends Component {
  constructor(props) {
    super(props);

    this.state = {
      services: [
        {
          iconPath: "osago-icon", url: "osago", title: (<> Страхування <br /> автомобіля </>),
          description: "Обов’язкове автострахування, покриває шкоду іншим учасникам ДТП"
        },
        {
          iconPath: "osago-icon", url: "zelena-karta", title: (<> Зелена <br /> карта </>),
          description: "Міжнародне автострахування для подорожей за кордон",
        },
        {
          iconPath: "osago-icon", url: "neshchasnyi-vypadok", title: (<> Нещасний <br /> випадок </>),
          description: "Компенсація у разі травм, інвалідності чи смерті",
        },
        {
          iconPath: "osago-icon", url: "turystychna", title: (<> Туристичне <br /> страхування </>),
          description: "Медичний захист у подорожах, включає екстрену допомогу",
        },
      ]
    }
  }

  render() {
    const { services } = this.state;

    return (
      <div className="page-container">
        <Header />
        <main className="home-page">
          <div className="main-content-image">
            <MainImage h1Text="Страхування"
              h2Text="Купити поліс автоцивілки, каско, зелену карту, туристичне страхування" />
            <div className="services-container-wrapper">
              <div className="services-container">
                {services.map((service, index) => (
                  <Service
                    key={index}
                    url={service.url}
                    iconPath={service.iconPath}
                    title={service.title}
                    description={service.description}
                  />
                ))}
              </div>
            </div>
          </div>
        </main >
        <Footer />
      </div >
    );
  };
};
