import React, { memo } from 'react'
import "./Card.modules.css";
import { getOptimizedImageSources } from "../../../utils/mediaHelpers";

function Card({images , title1 , title2 , title3 , title4, eager = false}) { 
    const { webpSrcSet, fallback } = getOptimizedImageSources(images, { smallW: 400, largeW: 760, fallbackW: 480 });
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
                        alt={title1 || ""}
                        height={320}
                        width={360}
                        loading={eager ? "eager" : "lazy"}
                        decoding="async"
                    />
                </picture>

                <div id="medical-heading">
                    <h3 align="center" className='fw-bold fs-3 text-dark' id='h1'>{title1}</h3><br />
                    <h3 align="center" id='h2'>{title2}</h3><br />
                    <h3 align="center" id='h3'>{title3}</h3><br />
                    <h3 align="center" id='h4'>{title4}</h3><br />
                </div>

                <button className='btn btn-outline-info p-3 w-50 rounded rounded-5' id="apply_btn">Apply Now</button>

            </div>
        </div>
    )
}

export default memo(Card);
