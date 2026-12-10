import { Link } from "react-router-dom";
import "./SectionHeading.css";

export default function SectionHeading({
  id,
  kicker,
  title,
  lead,
  action,
  align = "split",
  className = "",
}) {
  return (
    <header className={`section-head section-head--${align} ${className}`.trim()}>
      <div className="section-head__title">
        {kicker ? <p className="kicker">{kicker}</p> : null}
        <h2 id={id}>{title}</h2>
      </div>

      {lead || action ? (
        <div className="section-head__body">
          {lead ? <p>{lead}</p> : null}
          {action ? (
            <Link className="section-head__link" to={action.to}>
              {action.label}
            </Link>
          ) : null}
        </div>
      ) : null}
    </header>
  );
}
