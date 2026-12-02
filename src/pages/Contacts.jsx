import Logo from '../components/Logo.jsx';
import PageHero from '../components/PageHero.jsx';
import '../styles/contacts.css';

export default function Contacts() {
  return <>
    <PageHero label="БУДЕМ НА СВЯЗИ" title="Контакты" subtitle="Свяжитесь с нами по вопросам приобретения воды и сотрудничества." />
    <section className="section"><div className="container contact-grid">
      <div><div className="eyebrow blue">ПРОИЗВОДИТЕЛЬ</div><h2>ООО «Стройлюкс»</h2><p className="muted">Оптовые и розничные обращения, вопросы о продукции и сотрудничестве.</p>
        <div className="contact-details">
          <div><small>Официальный представитель</small><b>ИП Вон Раиса Михайловна</b></div>
          <div><small>Юридический адрес</small><b>344103 г. Ростов-на-Дону, ул. Акмолинская д. 71</b></div>
          <div><small>Адрес производства</small><b>346555 Ростовская область Усть-Донецкий район ст. Усть-Быстрянская</b></div>
          <div><small>Телефон</small><b><a href="tel:+79281072002">8 928 107 20 02</a></b></div>
          <div><small>Доп. телефон</small><b><a href="tel:+78632979681">8 863 297 96 81</a></b></div>
          <div><small>Электронная почта</small><b><a href="mailto:vodoley-rnd@mail.ru">vodoley-rnd@mail.ru</a></b></div>
          <div><small>Официальный сайт</small><b><a href="https://vodoleyrnd.ru" target="_blank" rel="noopener noreferrer">водолейрнд.рф</a></b></div>
        </div>
      </div>
      <aside className="contact-card"><Logo /><h3>Открыты к сотрудничеству</h3><p>Будем рады ответить на ваши вопросы.</p>
        <div className="map-container">
          <iframe src="https://yandex.ru/map-widget/v1/?text=Ростовская+область+Усть-Донецкий+район+станица+Усть-Быстрянская&z=13&l=map" width="100%" height="280" frameBorder="0" allowFullScreen="true" style={{position:'relative'}}></iframe>
        </div>
      </aside>
    </div></section>
  </>;
}
