import React, { memo } from 'react';
import { useNavigate } from 'react-router-dom';
import { getOptimizedImageSources } from '../../../utils/mediaHelpers';
import { navigateToSection } from '../../../utils/navigationHelpers';
import './Card.modules.css';

function Card({ images, title1, title2, title3, title4, eager = false }) {
  const navigate = useNavigate();
  const { webpSrcSet, fallback } = getOptimizedImageSources(images, {
    smallW: 400,
    largeW: 760,
    fallbackW: 480,
  });

  return (
    <div>
      <div id="medial_box">
        <picture>
          {webpSrcSet && (
            <source
              type="image/webp"
              srcSet={webpSrcSet}
              sizes="(max-width: 576px) 92vw, (max-width: 1000px) 46vw, 360px"
            />
          )}
          <img
            src={fallback}
            alt={title1 || ''}
            height={320}
            width={360}
            loading={eager ? 'eager' : 'eager'}
            decoding="async"
          />
        </picture>

        <div id="medical-heading">
          <h3 className="package-title" id="h1">{title1}</h3>
          <h3 id="h2">{title2}</h3>
          <h3 id="h3">{title3}</h3>
          <h3 id="h4">{title4}</h3>
        </div>

        <button
          type="button"
          className="package-apply-btn"
          id="apply_btn"
          onClick={() => navigateToSection(navigate, 'appointment-section', '/facilities')}
        >
          Apply Now
        </button>
      </div>
    </div>
  );
}

export default memo(Card);
