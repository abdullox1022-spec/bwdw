import React, { useState } from 'react';
import './App.css';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedCategory, setSelectedCategory] = useState('Barchasi');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', phone: '', course: 'Fullstack Dasturlash' });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [contactSent, setContactSent] = useState(false);

  // Kurslar ro'yxati
  const courses = [
    { id: 1, title: 'Fullstack Dasturlash', category: 'IT', price: '1,200,000 so\'m/oy', duration: '8 oy', level: 'Noldan professionalgacha', desc: 'React, Node.js va zamonaviy ma\'lumotlar bazalari bilan to\'liq dasturlashni o\'rganing.', img: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=600&q=80' },
    { id: 2, title: 'Python va Data Science', category: 'IT', price: '1,100,000 so\'m/oy', duration: '6 oy', level: 'O\'rta', desc: 'Sun\'iy intellekt, ma\'lumotlar tahlili va Python dasturlash tilini mukammal o\'zlashtiring.', img: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&q=80' },
    { id: 3, title: 'Intensiv Ingliz tili', category: 'Tillar', price: '750,000 so\'m/oy', duration: '4 oy', level: 'Barcha darajalar', desc: 'Speaking va grammatikaga asoslangan tezkor metodika yordamida tilni o\'rganing.', img: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&w=600&q=80' },
    { id: 4, title: 'Koreys tili (TOPIK)', category: 'Tillar', price: '700,000 so\'m/oy', duration: '5 oy', level: 'Boshlang\'ich', desc: 'TOPIK imtihoniga tayyorgarlik va erkin muloqot qilish ko\'nikmalarini egallang.', img: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=600&q=80' },
    { id: 5, title: 'Robototexnika va Arduino', category: 'Injiniring', price: '900,000 so\'m/oy', duration: '6 oy', level: 'Maktab o\'quvchilari', desc: 'Bolalar va o\'smirlar uchun elektronika, sxemalar va robotlar yasash kursi.', img: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=600&q=80' },
    { id: 6, title: 'Motion Design va Animation', category: 'IT', price: '950,000 so\'m/oy', duration: '4 oy', level: 'Boshlang\'ich', desc: 'After Effects va Premiere Pro yordamida professional animatsiyalar yaratish.', img: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=600&q=80' },
  ];

  // Ustozlar ro'yxati
  const teachers = [
    { id: 1, name: 'Sardorbek Olimov', role: 'Lead Fullstack Instructor', exp: '6+ yil tajriba', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80' },
    { id: 2, name: 'Zilola Umarova', role: 'Senior English Mentor', exp: '8+ yil tajriba', img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80' },
    { id: 3, name: 'Temur Karimov', role: 'Data Scientist & AI Engineer', exp: '5+ yil tajriba', img: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80' },
    { id: 4, name: 'Kamola Nazarova', role: 'Robototexnika mutaxassisi', exp: '4+ yil tajriba', img: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=400&q=80' },
  ];

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setIsModalOpen(false);
      setFormData({ name: '', phone: '', course: 'Fullstack Dasturlash' });
    }, 2000);
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    setContactSent(true);
    setTimeout(() => {
      setContactSent(false);
      setContactForm({ name: '', email: '', message: '' });
    }, 3000);
  };

  return (
    <div className="alpha-app">
      {/* NAVBAR */}
      <header className="navbar">
        <div className="nav-container">
          <div className="logo" onClick={() => setCurrentPage('home')}>
            <span className="logo-badge">⚡</span> Alpha Academy
          </div>
          <nav className="nav-links">
            <button className={currentPage === 'home' ? 'active' : ''} onClick={() => setCurrentPage('home')}>Bosh sahifa</button>
            <button className={currentPage === 'courses' ? 'active' : ''} onClick={() => setCurrentPage('courses')}>Kurslar</button>
            <button className={currentPage === 'teachers' ? 'active' : ''} onClick={() => setCurrentPage('teachers')}>Ustozlar</button>
            <button className={currentPage === 'about' ? 'active' : ''} onClick={() => setCurrentPage('about')}>Biz haqimizda</button>
            <button className={currentPage === 'contact' ? 'active' : ''} onClick={() => setCurrentPage('contact')}>Aloqa</button>
          </nav>
          <button className="cta-btn" onClick={() => setIsModalOpen(true)}>Ariza berish</button>
        </div>
      </header>

      {/* ASOSIY SAHIFA MAZMUNI */}
      <main className="main-content">
        {/* 1. BOSH SAHIFA */}
        {currentPage === 'home' && (
          <div className="page home-page">
            <section className="hero">
              <div className="hero-text">
                <span className="hero-tag">Kelajak shu yerdan boshlanadi</span>
                <h1>IT va zamonaviy kasblarni <span className="highlight">Alpha</span> bilan o'rganing</h1>
                <p>Amaliyotga asoslangan darslar, xalqaro tajribaga ega ustozlar va real loyihalar orqali o'z karyerangizni quring.</p>
                <div className="hero-buttons">
                  <button className="btn-primary" onClick={() => setCurrentPage('courses')}>Kurslarni tanlash</button>
                  <button className="btn-secondary" onClick={() => setIsModalOpen(true)}>Konsultatsiya olish</button>
                </div>
              </div>
              <div className="hero-image">
                <img src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80" alt="Alpha Academy" />
              </div>
            </section>

            <section className="features-grid">
              <div className="feature-card">
                <div className="f-icon">🎯</div>
                <h3>100% Amaliyot</h3>
                <p>Nazariyadan tashqari real buyurtmalar va keyslar ustida ishlaymiz.</p>
              </div>
              <div className="feature-card">
                <div className="f-icon">💡</div>
                <h3>Individual yondashuv</h3>
                <p>Har bir o'quvchiga shaxsiy mentor biriktiriladi va natijasi nazorat qilinadi.</p>
              </div>
              <div className="feature-card">
                <div className="f-icon">🚀</div>
                <h3>Karyera markazi</h3>
                <p>Bitiruvchilarga rezyume yozish va intervyularga tayyorlanishda ko'maklashamiz.</p>
              </div>
            </section>
          </div>
        )}

        {/* 2. KURSLAR SAHIFASI */}
        {currentPage === 'courses' && (
          <div className="page courses-page">
            <h2>Bizning o'quv kurslarimiz</h2>
            <p className="subtitle">O'zingizga mos yo'nalishni tanlang va qadam baqadam o'rganing</p>
            
            <div className="category-filters">
              {['Barchasi', 'IT', 'Tillar', 'Injiniring'].map(cat => (
                <button 
                  key={cat} 
                  className={selectedCategory === cat ? 'filter-btn active' : 'filter-btn'}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="courses-grid">
              {courses
                .filter(c => selectedCategory === 'Barchasi' || c.category === selectedCategory)
                .map(course => (
                  <div key={course.id} className="course-card">
                    <img src={course.img} alt={course.title} />
                    <div className="course-info">
                      <span className="badge">{course.category}</span>
                      <h3>{course.title}</h3>
                      <p>{course.desc}</p>
                      <div className="course-meta">
                        <span>⏳ {course.duration}</span>
                        <span>📊 {course.level}</span>
                      </div>
                      <div className="course-footer">
                        <span className="price">{course.price}</span>
                        <button className="btn-sm" onClick={() => setIsModalOpen(true)}>Yozilish</button>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* 3. USTOZLAR SAHIFASI */}
        {currentPage === 'teachers' && (
          <div className="page teachers-page">
            <h2>Professional Mentorlar</h2>
            <p className="subtitle">Sohaning yetakchi mutaxassislaridan saboq oling</p>
            
            <div className="teachers-grid">
              {teachers.map(t => (
                <div key={t.id} className="teacher-card">
                  <img src={t.img} alt={t.name} />
                  <h3>{t.name}</h3>
                  <p className="role">{t.role}</p>
                  <span className="exp">{t.exp}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 4. BIZ HAQIMIZDA SAHIFASI */}
        {currentPage === 'about' && (
          <div className="page about-page">
            <h2>Alpha Academy haqida</h2>
            <p className="subtitle">Innovatsion ta'lim va kelajak kasblarini yetkazib beruvchi markaz</p>
            
            <div className="about-container">
              <div className="about-text">
                <h3>Bizning vazifamiz — yoshlarga jahon standartlaridagi ta'limni ulashish.</h3>
                <p>Alpha Academy o'z faoliyatini 2021-yilda boshlagan bo'lib, hozirgi kunga kelib minglab yoshlarga IT va zamonaviy kasblarni o'rgatdi. Bizning o'quv dasturlarimiz xalqaro talablar asosida doimiy yangilanib boradi.</p>
                <ul>
                  <li>✔️ Eng so'nggi texnologiyalar bilan jihozlangan kompyuter sinflari</li>
                  <li>✔️ 24/7 davomida ishlaydigancoworking zona</li>
                  <li>✔️ Doimiy speaker-meetinglar va master-klasslar</li>
                </ul>
              </div>
              <div className="about-stats">
                <div className="stat-box">
                  <h4>4500+</h4>
                  <p>Muvaffaqiyatli bitiruvchilar</p>
                </div>
                <div className="stat-box">
                  <h4>12+</h4>
                  <p>Ixtisoslashgan kurslar</p>
                </div>
                <div className="stat-box">
                  <h4>88%</h4>
                  <p>Ishga joylashish ko'rsatkichi</p>
                </div>
                <div className="stat-box">
                  <h4>25+</h4>
                  <p>Tajribali mentorlar</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 5. ALOQA SAHIFASI */}
        {currentPage === 'contact' && (
          <div className="page contact-page">
            <h2>Biz bilan bog'lanish</h2>
            <p className="subtitle">Savollaringiz bormi yoki markazimizga tashrif buyurmoqchimisiz?</p>
            
            <div className="contact-wrapper">
              <div className="contact-info-box">
                <h3>Markaz manzili va aloqa</h3>
                <p>📍 <strong>Manzil:</strong> Toshkent shahar, Amir Temur ko'chasi, 108-uy</p>
                <p>📞 <strong>Telefon:</strong> +998 (78) 777-88-99</p>
                <p>✉️ <strong>Email:</strong> support@alphaacademy.uz</p>
                <p>🕒 <strong>Ish vaqti:</strong> Har kuni: 09:00 - 21:00</p>
              </div>

              <form className="contact-form" onSubmit={handleContactSubmit}>
                <h3>Savol yo'llash</h3>
                {contactSent && <div className="success-alert">Xabaringiz qabul qilindi! Tez orada operatorlarimiz siz bilan bog'lanishadi.</div>}
                <div className="form-group">
                  <label>Ismingiz</label>
                  <input 
                    type="text" 
                    required 
                    value={contactForm.name} 
                    onChange={e => setContactForm({...contactForm, name: e.target.value})} 
                    placeholder="Ismingizni kiriting"
                  />
                </div>
                <div className="form-group">
                  <label>Telefon raqam yoki Email</label>
                  <input 
                    type="text" 
                    required 
                    value={contactForm.email} 
                    onChange={e => setContactForm({...contactForm, email: e.target.value})} 
                    placeholder="+998 93 123 45 67"
                  />
                </div>
                <div className="form-group">
                  <label>Xabar matni</label>
                  <textarea 
                    rows="4" 
                    required 
                    value={contactForm.message} 
                    onChange={e => setContactForm({...contactForm, message: e.target.value})} 
                    placeholder="Savolingizni yozing..."
                  ></textarea>
                </div>
                <button type="submit" className="btn-primary">Xabar yuborish</button>
              </form>
            </div>
          </div>
        )}
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-content">
          <div className="f-col">
            <h3>⚡ Alpha Academy</h3>
            <p>Kelajak kasblarini bugundan boshlab biz bilan o'rganing.</p>
          </div>
          <div className="f-col">
            <h4>Tezkor havolalar</h4>
            <button onClick={() => setCurrentPage('home')}>Bosh sahifa</button>
            <button onClick={() => setCurrentPage('courses')}>Kurslar</button>
            <button onClick={() => setCurrentPage('about')}>Biz haqimizda</button>
          </div>
          <div className="f-col">
            <h4>Bog'lanish</h4>
            <p>📞 +998 78 777-88-99</p>
            <p>✉️ support@alphaacademy.uz</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 Alpha Academy. Barcha huquqlar himoyalangan.</p>
        </div>
      </footer>

      {/* MODAL WINDOW */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <button className="close-btn" onClick={() => setIsModalOpen(false)}>×</button>
            <h2>Kursga ro'yxatdan o'tish</h2>
            {isSubmitted ? (
              <div className="success-msg">
                🎉 Arizangiz muvaffaqiyatli yuborildi! Tez orada sizga qo'ng'iroq qilamiz.
              </div>
            ) : (
              <form onSubmit={handleRegisterSubmit}>
                <div className="form-group">
                  <label>Ism va familiyangiz</label>
                  <input 
                    type="text" 
                    required 
                    value={formData.name} 
                    onChange={e => setFormData({...formData, name: e.target.value})}
                    placeholder="Masalan: Jasur Alimov"
                  />
                </div>
                <div className="form-group">
                  <label>Telefon raqamingiz</label>
                  <input 
                    type="tel" 
                    required 
                    value={formData.phone} 
                    onChange={e => setFormData({...formData, phone: e.target.value})}
                    placeholder="+998 90 123 45 67"
                  />
                </div>
                <div className="form-group">
                  <label>Kursni tanlang</label>
                  <select 
                    value={formData.course} 
                    onChange={e => setFormData({...formData, course: e.target.value})}
                  >
                    {courses.map(c => (
                      <option key={c.id} value={c.title}>{c.title}</option>
                    ))}
                  </select>
                </div>
                <button type="submit" className="btn-primary w-100">Ariza yuborish</button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}