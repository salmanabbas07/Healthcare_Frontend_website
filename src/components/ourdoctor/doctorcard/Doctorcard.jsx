import React, { memo } from 'react';
import './Doctorcard.modules.css';
import { FaTwitter, FaFacebookF, FaLinkedin } from 'react-icons/fa6';
import { getOptimizedImageSources } from '../../../utils/mediaHelpers';

function Doctorcard({ images, name, about, sec }) {
  const { webpSrcSet, fallback } = getOptimizedImageSources(images, {
    smallW: 420,
    largeW: 760,
    fallbackW: 500,
  });

  return (
    <div id="d-card">
      <picture className="d-card-pic">
        {webpSrcSet && (
          <source
            type="image/webp"
            srcSet={webpSrcSet}
            sizes="(max-width: 450px) 95vw, 350px"
          />
        )}
        <img
          src={fallback}
          alt={name || ''}
          width={420}
          height={630}
          loading="lazy"
          decoding="async"
        />
      </picture>

      <div id="d-heading">
        <h1>{name}</h1>
        <h3>{sec}</h3>
        <p>{about}</p>

        <hr />

        <div id="d-icon">
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label={`${name} Twitter`}>
            <FaTwitter />
          </a>
          <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" aria-label={`${name} Facebook`}>
            <FaFacebookF />
          </a>
          <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer" aria-label={`${name} LinkedIn`}>
            <FaLinkedin />
          </a>
        </div>
      </div>
    </div>
  );
}

export default memo(Doctorcard);
