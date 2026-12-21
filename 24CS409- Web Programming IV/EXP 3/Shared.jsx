import { Link } from "react-router-dom";

export function SectionHeading({ eyebrow, title, copy, link, linkText }) {
  return <div className="section-heading">
    <div><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{copy && <p>{copy}</p>}</div>
    {link && <Link className="text-link" to={link}>{linkText || "Explore all"} <span>↗</span></Link>}
  </div>;
}

export function CostumeCard({ item, index = 0 }) {
  return <article className="costume-card">
    <Link to={`/collections/${item._id}`} className="costume-image">
      <img src={item.image} alt={item.costumeName} loading="lazy" />
      <span className="image-index">0{index + 1}</span><span className="image-arrow">↗</span>
    </Link>
    <div className="card-meta"><span>{item.category}</span><span>${Number(item.price).toFixed(0)}</span></div>
    <h3>{item.costumeName}</h3>
    <p>{item.description}</p>
    <Link className="card-link" to={`/collections/${item._id}`}>View details <span>↗</span></Link>
  </article>;
}

export function Notice({ type = "error", children }) {
  return children ? <div className={`notice ${type}`} role="status">{children}</div> : null;
}

export function Loading({ label = "Loading the collection..." }) {
  return <div className="loading-state"><span className="loader"></span>{label}</div>;
}
