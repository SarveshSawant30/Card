import React from 'react'
import {Bookmark} from 'lucide-react';

const card = (props) => {
  return (
  
      <div className='card'>
      <div>
          <div className='Top'>
          <img src={props.brandLogo} alt='COMPANY'></img>
          <button >Save<Bookmark size={20} color="#ada7a7ff" /></button>
        </div>

        <div className='middle'>
          <h3>{props.companyname} <span>{props.datePosted}</span></h3>
          <h2>{props.jobRole}</h2>
            <div className='level'>
              <p className='pt'>{props.tag1}</p>
              <p className='sl'>{props.tag2}</p>
            </div>
        </div>
      </div>
          

        <div className='bottom'>
          <div>
            <h3>{props.pay}</h3>
            <h4>{props.location}</h4>
          </div>
          <button>Apply Now</button>
        </div>
    </div>

  )
}

export default card