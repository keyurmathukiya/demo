import React from 'react'
import { Link } from 'react-router-dom'
import { Banner } from 'payload/components'

import { SeedButton } from './SeedButton'

import './index.scss'

const baseClass = 'before-dashboard'

const BeforeDashboard: React.FC = () => {
  return (
    <div className={baseClass}>
      <Banner className={`${baseClass}__banner`} type="success">
        <h4>Welcome to your dashboard!</h4>
      </Banner>
      Here&apos;s what to do next:
      <ul className={`${baseClass}__instructions`}>
        <li>
          <SeedButton />
          {' with a few products and pages to jump-start your new project, then '}
          <a href="/">visit your website</a>
          {' to see the results.'}
        </li>
        
       
      </ul>
      {'Pro Tip: This block is a '}
      <a
        href={'https://payloadcms.com/docs/admin/components#base-component-overrides'}
        target="_blank"
        rel="noopener noreferrer"
      >
        custom component
      </a>
      , you can remove it at any time by updating your <strong>Quickbuy</strong>.
    </div>
  )
}

export default BeforeDashboard
