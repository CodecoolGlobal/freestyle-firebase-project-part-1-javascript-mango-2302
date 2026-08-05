import "./PageTitle.css";

function PageTitle({ title, description }) {
  return (
    <header className="page-title">
      <h2>{title}</h2>

      {description && <p>{description}</p>}
    </header>
  );
}

export default PageTitle;
