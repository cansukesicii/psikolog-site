import { useState } from "react";
import "./App.css";
import homePortrait from "./assets/home-portrait.jpeg";
import aboutPhoto from "./assets/about-photo.jpeg";

function App() {
  const [page, setPage] = useState("home");
  const [sent, setSent] = useState(false);
  const [appointments, setAppointments] = useState([]);
  const [showAdmin, setShowAdmin] = useState(false);
  const [adminPassword, setAdminPassword] = useState("");
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminFilter, setAdminFilter] = useState("Tümü");

  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.target;

    const newAppointment = {
      name: form.name.value,
      email: form.email.value,
      phone: form.phone.value,
      type: form.type.value,
      message: form.message.value,
      status: "Beklemede",
    };

    setAppointments([...appointments, newAppointment]);
    setSent(true);
    form.reset();
  };

  const handleAdminLogin = (e) => {
    e.preventDefault();

    if (adminPassword === "1234") {
      setIsAdmin(true);
      setAdminPassword("");
    } else {
      alert("Hatalı şifre!");
    }
  };

  const updateAppointmentStatus = (index, status) => {
    const updatedAppointments = [...appointments];
    updatedAppointments[index] = {
      ...updatedAppointments[index],
      status,
    };
    setAppointments(updatedAppointments);
  };

  const deleteAppointment = (index) => {
    const updatedAppointments = appointments.filter((_, i) => i !== index);
    setAppointments(updatedAppointments);
  };

  const filteredAppointments =
    adminFilter === "Tümü"
      ? appointments
      : appointments.filter((item) => item.status === adminFilter);

  const getStatusClass = (status) => {
    if (status === "Onaylandı") return "status-badge approved";
    if (status === "İptal Edildi") return "status-badge cancelled";
    return "status-badge pending";
  };

  return (
    <div>
      <nav className="navbar">
        <div className="logo" onClick={() => setPage("home")}>
          Psikolog Gizem Eroğlu
        </div>

        <div className="menu">
          <button type="button" className="nav-link" onClick={() => setPage("home")}>
            Ana Sayfa
          </button>
          <button type="button" className="nav-link" onClick={() => setPage("about")}>
            Hakkımda
          </button>
          <button type="button" className="nav-link" onClick={() => setPage("services")}>
            Hizmetler
          </button>
          <button type="button" className="nav-link" onClick={() => setPage("process")}>
            Terapi Süreci
          </button>
          <button type="button" className="nav-link" onClick={() => setPage("blog")}>
            Blog
          </button>
          <button type="button" className="nav-link" onClick={() => setPage("contact")}>
            İletişim
          </button>

          <button
            type="button"
            className="admin-btn"
            onClick={() => setShowAdmin(!showAdmin)}
          >
            Yönetici
          </button>
        </div>
      </nav>

      {page === "home" && (
        <>
          <section
            className="home-hero-cover"
            style={{ backgroundImage: `url(${homePortrait})` }}
          >
            <div className="home-hero-overlay">
              <div className="home-hero-content home-quote-content">
                <span className="home-subtitle">
                  Psikolog & Psikolojik Danışmanlık
                </span>

                <h1>Psikolog Gizem Eroğlu</h1>

                <div className="home-line"></div>

                <div className="home-main-quote">
                  <p>“Dışarıya bakan rüya görür, içeriye bakan uyanır.”</p>
                </div>

                <strong>- Carl Jung</strong>
              </div>
            </div>
          </section>

          <section className="stats">
            <div>
              <h2>500+</h2>
              <p>Danışan Görüşmesi</p>
            </div>
            <div>
              <h2>6+</h2>
              <p>Yıllık Deneyim</p>
            </div>
            <div>
              <h2>Online</h2>
              <p>Terapi Seçeneği</p>
            </div>
          </section>
        </>
      )}

      {page === "about" && (
        <section className="about about-page">
          <div className="about-editorial">
            <div className="about-editorial-image">
              <img src={aboutPhoto} alt="Psikolog Gizem Eroğlu" />
            </div>

            <div className="about-editorial-text">
              <span className="section-label">Hakkımda</span>

              <h2>İç dünyanıza eşlik eden güvenli bir terapi alanı</h2>

              <div className="about-line"></div>

              <p>
                Ben Psikolog Gizem Eroğlu. Terapi sürecinde danışanların
                kendilerini daha yakından tanımalarına, duygularını
                anlamlandırmalarına ve yaşamlarında daha sağlıklı bir denge
                kurmalarına eşlik ediyorum.
              </p>

              <p>
                Her görüşme; güven, gizlilik ve yargılanmadan anlaşılma ihtiyacı
                üzerine kurulur. Süreç, kişinin kendi hikayesine, ihtiyaçlarına
                ve içsel ritmine göre özenle şekillenir.
              </p>

              <div className="about-mini-list">
                <div>
                  <strong>Güvenli terapi alanı</strong>
                  <span>Yargısız ve gizli görüşme süreci</span>
                </div>
                <div>
                  <strong>Kişiye özel yaklaşım</strong>
                  <span>İhtiyaçlarınıza göre şekillenen plan</span>
                </div>
                <div>
                  <strong>Duygusal farkındalık</strong>
                  <span>Kendinizi anlama ve güçlenme</span>
                </div>
              </div>

              <button
                type="button"
                className="btn about-btn"
                onClick={() => setPage("contact")}
              >
                Randevu Talebi Oluştur
              </button>
            </div>
          </div>
        </section>
      )}

      {page === "services" && (
        <>
          <section className="services services-premium">
            <div className="service-panel service-light">
              <div className="service-icon">☁</div>
              <h3>Bireysel Terapi</h3>
              <p>
                Bireysel terapi; kaygı, stres, duygu düzenleme ve yaşam içindeki
                zorlanmaları güvenli bir alanda anlamlandırmaya destek olur.
              </p>
              <button type="button" onClick={() => setPage("contact")}>
                Devamını oku
              </button>
            </div>

            <div className="service-panel service-beige">
              <div className="service-icon">♡</div>
              <h3>Çift Terapisi</h3>
              <p>
                İlişkide yaşanan iletişim sorunlarını, duygusal mesafeyi ve
                tekrar eden döngüleri birlikte anlamaya alan açan bir süreçtir.
              </p>
              <button type="button" onClick={() => setPage("contact")}>
                Devamını oku
              </button>
            </div>

            <div className="service-panel service-taupe">
              <div className="service-icon">◎</div>
              <h3>Kaygı ve Stres</h3>
              <p>
                Günlük yaşamda yoğunlaşan kaygı, panik, stres ve bedensel
                gerginlik durumlarında kişiye özel destek sunulur.
              </p>
              <button type="button" onClick={() => setPage("contact")}>
                Devamını oku
              </button>
            </div>

            <div className="service-panel service-stone">
              <div className="service-icon">⌂</div>
              <h3>Aile Danışmanlığı</h3>
              <p>
                Aile üyeleri arasındaki iletişim, sınırlar, duygusal bağlar ve
                ilişkisel ihtiyaçlar birlikte ele alınır.
              </p>
              <button type="button" onClick={() => setPage("contact")}>
                Devamını oku
              </button>
            </div>
          </section>

          <section className="therapy-areas">
            <div className="therapy-intro">
              <span className="section-label">Terapi Alanları</span>
              <h2>Destek Sağladığım Alanlar</h2>
              <p>
                Her bireyin yaşadığı zorluklar, yaşam deneyimleri ve ihtiyaçları
                kendine özgüdür. Terapi süreci kişiye özel olarak ilerler.
              </p>
            </div>

            <div className="therapy-list">
              <div><span>01</span><strong>Kaygı Bozuklukları</strong></div>
              <div><span>02</span><strong>Özgüven</strong></div>
              <div><span>03</span><strong>Depresyon</strong></div>
              <div><span>04</span><strong>Öfke Kontrolü</strong></div>
              <div><span>05</span><strong>Stres</strong></div>
              <div><span>06</span><strong>Güven Sorunları</strong></div>
              <div><span>07</span><strong>Yeme Bozuklukları</strong></div>
              <div><span>08</span><strong>Panik Atak</strong></div>
              <div><span>09</span><strong>İlişki Problemleri</strong></div>
              <div><span>10</span><strong>Yas, Kayıp ve Ayrılık</strong></div>
            </div>
          </section>
        </>
      )}

      {page === "process" && (
        <section className="process process-elegant">
          <div className="process-elegant-header">
            <span className="section-label">Yaklaşımım</span>
            <h2>Nasıl çalışıyorum?</h2>
            <p>
              Her görüşme, sizin ihtiyaçlarınıza ve yaşam deneyiminize göre
              şekillenir. Güvenli, anlaşılır ve kişiye özel bir terapi süreci
              sunuyorum.
            </p>
          </div>

          <div className="process-elegant-steps">
            <div>
              <span>01</span>
              <h3>İlk Görüşme</h3>
              <p>
                Sizi tanımaya, beklentilerinizi anlamaya ve birlikte çalışmanın
                nasıl ilerleyeceğini değerlendirmeye odaklanırız.
              </p>
            </div>

            <div>
              <span>02</span>
              <h3>Kişisel Plan</h3>
              <p>
                İhtiyaçlarınıza uygun görüşme hedefleri ve terapi süreci
                birlikte belirlenir. Süreç tamamen size özel şekillenir.
              </p>
            </div>

            <div>
              <span>03</span>
              <h3>Danışmanlık Süreci</h3>
              <p>
                Düzenli görüşmelerle kendinizi daha iyi anlamanız, duygularınızı
                fark etmeniz ve güçlenmeniz desteklenir.
              </p>
            </div>
          </div>
        </section>
      )}

      {page === "blog" && (
        <section className="blog-clean-page">
          <div className="blog-clean-hero">
            <h2>Blog Yazılarım</h2>
          </div>

          <div className="blog-clean-board">
            <div className="blog-clean-top">
              <span>All Posts</span>
              <span>⌕</span>
            </div>

            <article className="blog-clean-post">
              <div className="blog-clean-meta">
                <div className="blog-avatar">G</div>
                <div>
                  <strong>GİZEM EROĞLU</strong>
                  <span>4 Oca · 2 dakikada okunur</span>
                </div>
              </div>

              <h3>Kaygı ile Baş Etme Yolları</h3>
              <p>
                Günlük yaşamda kaygıyı azaltmak, bedensel belirtileri fark etmek
                ve zihinsel yükü daha sağlıklı yönetmek için uygulanabilecek
                temel yöntemler.
              </p>

              <div className="blog-clean-footer">
                <span>6 görüntüleme</span>
                <span>0 yorum</span>
                <button type="button" onClick={() => setPage("contact")}>
                  Devamını Oku
                </button>
              </div>
            </article>

            <article className="blog-clean-post">
              <div className="blog-clean-meta">
                <div className="blog-avatar">G</div>
                <div>
                  <strong>GİZEM EROĞLU</strong>
                  <span>8 Oca · 3 dakikada okunur</span>
                </div>
              </div>

              <h3>Stres Yönetimi Neden Önemlidir?</h3>
              <p>
                Stresin beden ve zihin üzerindeki etkilerini anlamak, günlük
                yaşamda daha dengeli kalabilmek ve içsel kaynakları güçlendirmek
                için önemlidir.
              </p>

              <div className="blog-clean-footer">
                <span>9 görüntüleme</span>
                <span>0 yorum</span>
                <button type="button" onClick={() => setPage("contact")}>
                  Devamını Oku
                </button>
              </div>
            </article>

            <article className="blog-clean-post">
              <div className="blog-clean-meta">
                <div className="blog-avatar">G</div>
                <div>
                  <strong>GİZEM EROĞLU</strong>
                  <span>12 Oca · 2 dakikada okunur</span>
                </div>
              </div>

              <h3>Terapiye Ne Zaman Başvurulmalı?</h3>
              <p>
                Profesyonel destek almak için her şeyin dayanılmaz hale gelmesini
                beklemek gerekmez. Terapi, kendinizi anlamak için güvenli bir
                alan sunar.
              </p>

              <div className="blog-clean-footer">
                <span>12 görüntüleme</span>
                <span>0 yorum</span>
                <button type="button" onClick={() => setPage("contact")}>
                  Devamını Oku
                </button>
              </div>
            </article>
          </div>
        </section>
      )}

      {page === "contact" && (
        <section className="contact page-section">
          <div className="contact-box">
            <div>
              <span className="section-label">İletişim</span>
              <h2>Randevu Talebi</h2>
              <p>
                Formu doldurarak online veya yüz yüze görüşme için randevu
                talebi oluşturabilirsiniz.
              </p>
            </div>

            <form onSubmit={handleSubmit}>
              <input name="name" type="text" placeholder="Ad Soyad" required />
              <input name="email" type="email" placeholder="E-posta" required />
              <input name="phone" type="tel" placeholder="Telefon" required />

              <select name="type" required>
                <option value="">Görüşme Türü Seçiniz</option>
                <option>Online Terapi</option>
                <option>Yüz Yüze Terapi</option>
              </select>

              <textarea name="message" placeholder="Mesajınız"></textarea>

              <button type="submit">Gönder</button>

              {sent && (
                <p className="success-message">
                  Randevu talebiniz başarıyla alınmıştır.
                </p>
              )}
            </form>
          </div>

          <section className="map-section">
            <h2>Ofis Konumu</h2>

            <div className="map-container">
              <iframe
                title="Google Maps"
                src="https://www.google.com/maps?q=Istanbul&output=embed"
                width="100%"
                height="450"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
              ></iframe>
            </div>
          </section>
        </section>
      )}

      {showAdmin && (
        <section className="admin-section">
          {!isAdmin ? (
            <form className="admin-login" onSubmit={handleAdminLogin}>
              <h2>Yönetici Girişi</h2>

              <p className="admin-login-text">
                Randevu taleplerini görüntülemek için giriş yapın.
              </p>

              <input
                type="password"
                placeholder="Yönetici şifresi"
                value={adminPassword}
                onChange={(e) => setAdminPassword(e.target.value)}
              />

              <button type="submit">Giriş Yap</button>
            </form>
          ) : (
            <div className="admin-dashboard">
              <div className="admin-header">
                <div>
                  <span>Yönetici Paneli</span>
                  <h2>Randevu Talepleri</h2>
                  <p>Gelen randevu taleplerini buradan yönetebilirsiniz.</p>
                </div>

                <button
                  type="button"
                  className="logout-btn"
                  onClick={() => {
                    setIsAdmin(false);
                    setShowAdmin(false);
                  }}
                >
                  Çıkış Yap
                </button>
              </div>

              <div className="admin-stats">
                <div>
                  <strong>{appointments.length}</strong>
                  <span>Toplam</span>
                </div>
                <div>
                  <strong>
                    {appointments.filter((item) => item.status === "Beklemede").length}
                  </strong>
                  <span>Beklemede</span>
                </div>
                <div>
                  <strong>
                    {appointments.filter((item) => item.status === "Onaylandı").length}
                  </strong>
                  <span>Onaylandı</span>
                </div>
                <div>
                  <strong>
                    {appointments.filter((item) => item.status === "İptal Edildi").length}
                  </strong>
                  <span>İptal</span>
                </div>
              </div>

              <div className="admin-filters">
                {["Tümü", "Beklemede", "Onaylandı", "İptal Edildi"].map((filter) => (
                  <button
                    type="button"
                    key={filter}
                    className={adminFilter === filter ? "active-filter" : ""}
                    onClick={() => setAdminFilter(filter)}
                  >
                    {filter}
                  </button>
                ))}
              </div>

              {filteredAppointments.length === 0 ? (
                <div className="empty-admin">
                  <h3>Henüz randevu talebi yok</h3>
                  <p>Yeni talepler geldiğinde burada görünecek.</p>
                </div>
              ) : (
                <div className="appointment-cards">
                  {filteredAppointments.map((item, index) => {
                    const realIndex = appointments.indexOf(item);

                    return (
                      <div className="appointment-card" key={index}>
                        <div className="appointment-card-top">
                          <h3>{item.name}</h3>
                          <span className={getStatusClass(item.status)}>
                            {item.status}
                          </span>
                        </div>

                        <p><strong>E-posta:</strong> {item.email}</p>
                        <p><strong>Telefon:</strong> {item.phone}</p>
                        <p><strong>Görüşme Türü:</strong> {item.type}</p>
                        <p><strong>Mesaj:</strong> {item.message || "Mesaj yazılmadı."}</p>

                        <div className="appointment-actions">
                          <button
                            type="button"
                            onClick={() => updateAppointmentStatus(realIndex, "Onaylandı")}
                          >
                            Onayla
                          </button>

                          <button
                            type="button"
                            onClick={() => updateAppointmentStatus(realIndex, "İptal Edildi")}
                          >
                            İptal Et
                          </button>

                          <button type="button" onClick={() => deleteAppointment(realIndex)}>
                            Sil
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </section>
      )}

      <footer>
        <h3>Psikolog Gizem Eroğlu</h3>
        <p>Online ve Yüz Yüze Psikolojik Danışmanlık</p>
        <p>İstanbul</p>
        <p>+90 552 286 7950</p>
        <p>gizemerogluu@gmail.com</p>
        <br />
        <p>© 2026 Tüm Hakları Saklıdır.</p>
      </footer>
    </div>
  );
}

export default App;