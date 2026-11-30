import React, { memo } from 'react'
import About from '../about/About'
import Healthcare from '../healthcare/Healthcare'
import Ourdoctor from '../ourdoctor/Ourdoctor'

function Ab() {
  return (
    <div>
        <About eager />
        <Healthcare/>
        <Ourdoctor/>
    </div>
  )
}

export default memo(Ab);
