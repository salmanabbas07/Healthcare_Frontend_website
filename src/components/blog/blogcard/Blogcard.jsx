import React, { memo } from 'react'
import "./Blogcard.modules.css";
import { FaUserNurse, FaEye, FaRegComment } from "react-icons/fa6";
import { getOptimizedImageSources } from "../../../utils/mediaHelpers";

function Blogcard({ images , name , about , icon1 , icon2 , icon3 }) {
  const { webpSrcSet, fallback } = getOptimizedImageSources(images, { smallW: 480, largeW: 840, fallbackW: 540 });
  return (
    <div id='card'>
      <picture>
        {webpSrcSet && (
          <source
            type="image/webp"
            srcSet={webpSrcSet}
            sizes="(max-width: 600px) 92vw, 420px"
          />
        )}
        <img
          src={fallback}
          alt={name || ""}
          width={840}
          height={560}
          loading="lazy"
          decoding="async"
        />
      </picture>

      <h3>{name}</h3>
      <p>{about}</p>

      <div id="b-icon">
        <i className="fas fa-user-nurse" id='nurse' aria-hidden="true"><FaUserNurse /></i><h6>{icon1}</h6>
        <i className="fas fa-eye" id='eye' aria-hidden="true"><FaEye /></i><h6>{icon2}</h6>
        <i className="far fa-comment" id='comment' aria-hidden="true"><FaRegComment /></i><h6>{icon3}</h6>
      </div>
    </div>
  )
}

export default memo(Blogcard);
