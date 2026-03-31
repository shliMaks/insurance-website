import React, { Component } from "react";


export default class MainImage extends Component {
  constructor(props) {
    super(props);
  }

  render() {
    const { h1Text, h2Text } = this.props;

    return (
      <div className="main-image">
        {window.innerWidth > 588 && (<picture>
          {/* Велике зображення для екранів 1024px+ */}
          <source
            srcSet="/static/images/main_insurance_photo.avif"
            type="image/avif"
            media="(min-width: 1024px)"
          />
          <source
            srcSet="/static/images/main_insurance_photo.webp"
            type="image/webp"
            media="(min-width: 1024px)"
          />

          {/* Зменшене зображення для мобільних (до 1023px) */}
          <source
            srcSet="/static/images/main_insurance_photo.avif"//_small
            type="image/avif"
            media="(max-width: 1023px)"
          />
          <source
            srcSet="/static/images/main_insurance_photo.webp" //_small
            type="image/webp"
            media="(max-width: 1023px)"
          />

          {/* Fallback на випадок, якщо браузер не підтримує AVIF/WebP */}
          <img
            className="main-responsive-image"
            alt={h1Text}
            src="/static/images/main_insurance_photo_small.png"
            width="1048"
            height="212"
            fetchpriority="high"
            loading="eager"
          />
        </picture>
        )}
        <h1 className="main-text main-text-h">{h1Text}</h1>
        <h2 className="main-text main-text-p">{h2Text}</h2>
      </div>
    );
  }

}
