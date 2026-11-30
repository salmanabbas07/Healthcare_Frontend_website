import React, { memo } from 'react'
import Facilities from '../facilities/Facilities'
import Appointment from '../appointment/Appointment'
import SimpleSlider from '../testimonial/SimpleSlider1'

function Sevice() {
  return (
    <div>
        <Facilities/>
        <Appointment/>
        <SimpleSlider/>

    </div>
  )
}

export default memo(Sevice);
