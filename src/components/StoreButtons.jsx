import { FaApple, FaGooglePlay } from 'react-icons/fa'
import { storeLinks } from '../data/inviteapp'

const stores = [
  { key: 'ios', label: 'App Store', Icon: FaApple },
  { key: 'android', label: 'Google Play', Icon: FaGooglePlay },
]

function StoreButtons() {
  return (
    <div className="download-link">
      {stores.map(({ key, label, Icon }) => {
        const href = storeLinks[key]
        const content = (
          <>
            <Icon aria-hidden="true" />
            <span>
              {label}
              {!href && <small>Coming soon</small>}
            </span>
          </>
        )
        return href ? (
          <a key={key} className="d-link btn" href={href} target="_blank" rel="noreferrer">
            {content}
          </a>
        ) : (
          <span key={key} className="d-link btn disabled" aria-disabled="true">
            {content}
          </span>
        )
      })}
    </div>
  )
}

export default StoreButtons
