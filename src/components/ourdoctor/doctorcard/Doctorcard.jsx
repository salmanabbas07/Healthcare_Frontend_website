import React, { memo } from 'react'
import "./Doctorcard.modules.css";
import { FaTwitter, FaFacebookF, FaLinkedin } from "react-icons/fa6";
import { getOptimizedImageSources } from "../../../utils/mediaHelpers";

function Doctorcard({ images , name , about , sec }) {
  const { webpSrcSet, fallback } = getOptimizedImageSources(images, { smallW: 420, largeW: 760, fallbackW: 500 });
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
          alt={name || ""}
          width={420}
          height={630}
          loading="lazy"
          decoding="async"
        />
      </picture>

      <div id="d-heading">
        <h1>{name}</h1>
        <br />
        <h3>{sec}</h3>
        <br />
        <p> {about}</p>



        <hr />

        <div id="d-icon">
          <i className="fa-brands fa-twitter" aria-hidden="true"><FaTwitter /></i>
          <i className="fa-brands fa-facebook-f" aria-hidden="true"><FaFacebookF /></i>
          <i className="fa-brands fa-linkedin" aria-hidden="true"><FaLinkedin /></i>
        </div>
      </div>
    </div>
  )
}

export default memo(Doctorcard);
