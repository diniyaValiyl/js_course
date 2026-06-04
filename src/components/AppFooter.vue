<template>
  <footer class="footer">
    <div class="footer-content">
      <div class="footer-section">
        <h3>Стоматология "Вильдан"</h3>
        <p class="footer-description">
          Мы заботимся о вашей улыбке с 2005 года. 
          Современное оборудование, опытные специалисты, 
          индивидуальный подход к каждому пациенту.
        </p>
      </div>
      
      <div class="footer-section">
        <h4>Контакты</h4>
        <div class="contact-item">
          <i class="fas fa-phone"></i>
          <span>+7 (999) 123-45-67</span>
        </div>
        <div class="contact-item">
          <i class="fas fa-envelope"></i>
          <span>info@vildan-dent.ru</span>
        </div>
        <div class="contact-item">
          <i class="fas fa-map-marker-alt"></i>
          <span>г. Казань, ул. Вишневского, д. 15</span>
        </div>
      </div>
      
      <div class="footer-section">
        <h4>Часы работы</h4>
        <div class="working-hours">
          <p>Пн-Пт: 8:00 - 20:00</p>
          <p>Сб: 9:00 - 18:00</p>
          <p>Вс: 9:00 - 16:00</p>
        </div>
      </div>
      
      <div class="footer-section">
        <h4>Быстрые ссылки</h4>
        <div class="quick-links">
          <router-link to="/" class="footer-link">Главная</router-link>
          <router-link to="/doctors" class="footer-link">Наши врачи</router-link>
          <router-link to="/account" class="footer-link">Мои записи</router-link>
        </div>
      </div>
    </div>
    
    <div class="footer-bottom">
      <p>&copy; 2024 Стоматология "Вильдан". Все права защищены.</p>
      <div class="social-links">
        <a href="#" class="social-link"><i class="fab fa-vk"></i></a>
        <a href="#" class="social-link"><i class="fab fa-telegram"></i></a>
        <a href="#" class="social-link"><i class="fab fa-whatsapp"></i></a>
      </div>
    </div>
  </footer>
</template>


<style scoped>
.footer {
  background: linear-gradient(135deg, #1b5e20 0%, #2e7d32 100%);
  color: white;
  padding: 40px 20px 20px;
  margin-top: auto;
}

.footer-content {
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 40px;
  margin-bottom: 30px;
}

.footer-section h3,
.footer-section h4 {
  margin-bottom: 20px;
  color: white;
}

.footer-description {
  line-height: 1.6;
  opacity: 0.9;
}

.contact-item {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
}

.contact-item i {
  width: 20px;
}

.working-hours p {
  margin-bottom: 5px;
}

.quick-links {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.footer-link {
  color: white;
  text-decoration: none;
  opacity: 0.9;
  transition: opacity 0.3s;
}

.footer-link:hover {
  opacity: 1;
  text-decoration: underline;
}

.footer-bottom {
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  padding-top: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 20px;
}

.social-links {
  display: flex;
  gap: 15px;
}

.social-link {
  color: white;
  font-size: 1.2rem;
  transition: transform 0.3s;
}

.social-link:hover {
  transform: translateY(-3px);
}

@media (max-width: 768px) {
  .footer-content {
    grid-template-columns: 1fr;
  }
  
  .footer-bottom {
    flex-direction: column;
    text-align: center;
  }
}
</style>