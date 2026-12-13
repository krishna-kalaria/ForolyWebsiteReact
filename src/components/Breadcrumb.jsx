import { Link } from 'react-router-dom'

// Page header used on every page except the home page: page title plus a
// "Home / Parent / Title" trail on a background image.
// `parent` is optional: { label, to? }. Without `to` it is shown as plain text.
function Breadcrumb({ title, parent }) {
  return (
    <section className="breadcrumb-banner">
      <div className="container">
        <h1 data-anim="up">{title}</h1>
        <nav aria-label="Breadcrumb" data-anim="up" data-delay="100">
          <ol className="breadcrumb-trail">
            <li>
              <Link to="/">Home</Link>
            </li>
            {parent && (
              <li>{parent.to ? <Link to={parent.to}>{parent.label}</Link> : <span>{parent.label}</span>}</li>
            )}
            <li aria-current="page">
              <span>{title}</span>
            </li>
          </ol>
        </nav>
      </div>
    </section>
  )
}

export default Breadcrumb
