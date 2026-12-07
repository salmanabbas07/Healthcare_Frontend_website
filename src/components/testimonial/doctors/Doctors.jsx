import React, { memo } from 'react'
import './Doctors.modules.css'
import { getOptimizedImageSources } from '../../../utils/mediaHelpers';

function Doctors({image, description, patient, profession, eager = false}) {
  const { webpSrcSet, fallback } = getOptimizedImageSources(image, { smallW: 240, largeW: 440, fallbackW: 300, useDensity: true });
  return (
    <div className='testimonial'>
      <picture>
        {webpSrcSet && <source type="image/webp" srcSet={webpSrcSet} />}
        <img
          src={fallback}
          alt={patient || ""}
          height={200}
          width={200}
          loading={eager ? "eager" : "eager"}
          decoding="async"
        />
      </picture>
      <p className='description'>{description}</p>
      <br />
      <p className='patient'>{patient}</p>
      <br />
      <p className='profession'>{profession}</p>
      
    </div>
  )
}

export default memo(Doctors);
