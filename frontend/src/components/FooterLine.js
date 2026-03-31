import React, { Component, createRef } from "react";
import FooterLineIcon from "./FooterLineIcon";

export default class FooterLine extends Component {
  constructor(props) {
    super(props);
    this.state = {
      visibleIcons: [],
    };

    this.footerIconsRef = createRef();
    this.icons = [
      "visa",
      "master-card",
      "google-pay",
      "apple-pay",
      "mono-bank",
      "privat-bank",
      "a-bank",
      "oshchad-bank",
      "raifaizen-bank",
      "pumb-bank",
      "ukrsyb-bank",
      "credi-agricol-bank",
      "otp-bank",
      "tas-bank",
    ];
  }

  componentDidMount() {
    this.calculateVisibleIcons();
    window.addEventListener("resize", this.calculateVisibleIcons);
  }

  // componentWillUnmount() {
  //   window.removeEventListener("resize", this.calculateVisibleIcons);
  // }

  calculateVisibleIcons = () => {
    if (this.footerIconsRef.current) {
      const containerWidth = this.footerIconsRef.current.offsetWidth;
      let iconWidth = 90;
      if (containerWidth <= 826 - 20) {
        iconWidth = 60;
      }
      const maxVisibleIcons = Math.floor(containerWidth / iconWidth);
      this.setState({ visibleIcons: this.icons.slice(0, maxVisibleIcons) });
    }
  };

  render() {
    const { visibleIcons } = this.state;

    return (
      <div className="footer-line">
        <div className="footer-line-icons" ref={this.footerIconsRef}>
          {visibleIcons.map((icon) => (
            <FooterLineIcon key={icon} icon={icon} />
          ))}
        </div>
      </div>
    );
  }
}
