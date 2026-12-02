export default function Document({ title, detail, href }) {
  return <div className="document">{href ? <a href={href} className="document-link" target="_blank" rel="noopener noreferrer" /> : null}<span className="pdf">PDF</span><div><b>{title}</b><small>{detail}</small></div>{href ? null : <span className="add-file">Добавить файл</span>}</div>;
}
