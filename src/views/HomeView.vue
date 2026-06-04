<template>
  <div class="home-view">
    <section class="hero-section">
      <div class="hero-content">
        <h1 class="hero-title">Здоровая улыбка — ваша уверенность</h1>
        <p class="hero-subtitle">Стоматологическая клиника "Вильдан" — более 15 лет заботы о вашем здоровье</p>
        <router-link to="/doctors" class="btn btn-hero">
          <i class="fas fa-calendar-alt"></i>
          Записаться на приём
        </router-link>
      </div>
      <div class="hero-image">
        <i class="fas fa-tooth"></i>
      </div>
    </section>

    <!-- Информация о клинике -->
    <section class="clinic-info">
      <div class="alert">
        <i class="fas fa-info-circle"></i>
        <div>
          <h3>Важная информация</h3>
          <p>Наша клиника успешно работает в течение 28 лет! За это время мы помогли тысячам пациентов обрести здоровую и красивую улыбку.</p>
        </div>
      </div>
    </section>

    <!-- Преимущества -->
    <section class="features-section">
      <h2 class="section-title">Почему выбирают нас</h2>
      <div class="features-grid">
        <div class="feature-card">
          <div class="feature-icon">
            <i class="fas fa-user-md"></i>
          </div>
          <h3>Опытные врачи</h3>
          <p>Все наши специалисты имеют высшую квалификацию и регулярно повышают квалификацию</p>
        </div>
        
        <div class="feature-card">
          <div class="feature-icon">
            <i class="fas fa-heartbeat"></i>
          </div>
          <h3>Безопасность</h3>
          <p>Стерилизация инструментов высшего уровня, одноразовые расходные материалы</p>
        </div>
        
        <div class="feature-card">
          <div class="feature-icon">
            <i class="fas fa-clock"></i>
          </div>
          <h3>Гибкий график</h3>
          <p>Работаем без выходных, вечерние часы приёма, запись на удобное для вас время</p>
        </div>
        
        <div class="feature-card">
          <div class="feature-icon">
            <i class="fas fa-money-bill-wave"></i>
          </div>
          <h3>Доступные цены</h3>
          <p>Рассрочка платежа, скидки постоянным клиентам, работаем по ДМС</p>
        </div>
      </div>
    </section>

    <!-- Призыв к действию -->
    <section class="cta-section">
      <div class="cta-content">
        <h2>Готовы начать?</h2>
        <p>Запишитесь на бесплатную консультацию и получите персональный план лечения</p>
        <div class="cta-buttons">
          <router-link to="/doctors" class="btn btn-primary btn-large">
            <i class="fas fa-calendar-plus"></i>
            Выбрать врача
          </router-link>
          <a href="tel:+79991234567" class="btn btn-secondary btn-large">
            <i class="fas fa-phone"></i>
            Позвонить нам
          </a>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
// Компонент не требует сложной логики
</script>

<style scoped>
.home-view {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

/* Герой-секция */
.hero-section {
  background: linear-gradient(135deg, #e8f5e8 0%, #c8e6c9 100%);
  border-radius: 20px;
  padding: 50px;
  margin-bottom: 40px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  align-items: center;
}

.hero-content {
  max-width: 600px;
}

.hero-title {
  color: #2e7d32;
  font-size: 2.5rem;
  margin-bottom: 20px;
  line-height: 1.2;
}

.hero-subtitle {
  color: #666;
  font-size: 1.2rem;
  margin-bottom: 30px;
  line-height: 1.6;
}

.btn-hero {
  background: linear-gradient(135deg, #2e7d32 0%, #4caf50 100%);
  color: white;
  padding: 15px 35px;
  font-size: 1.1rem;
  font-weight: 600;
  border-radius: 30px;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  transition: all 0.3s;
}

.btn-hero:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 25px rgba(46, 125, 50, 0.3);
}

.hero-image {
  display: flex;
  justify-content: center;
  align-items: center;
}

.hero-image i {
  font-size: 15rem;
  color: #2e7d32;
  opacity: 0.3;
}

/* Информация о клинике */
.alert {
  background: linear-gradient(135deg, #fff3e0 0%, #ffe0b2 100%);
  border-left: 5px solid #ff9800;
  padding: 25px;
  border-radius: 15px;
  display: flex;
  gap: 20px;
  align-items: flex-start;
  margin-bottom: 50px;
}

.alert i {
  color: #ff9800;
  font-size: 2rem;
  flex-shrink: 0;
}

.alert h3 {
  color: #ef6c00;
  margin-bottom: 10px;
  font-size: 1.3rem;
}

.alert p {
  color: #666;
  line-height: 1.6;
}

/* Преимущества */
.section-title {
  text-align: center;
  color: #2e7d32;
  font-size: 2.2rem;
  margin-bottom: 40px;
  position: relative;
}

.section-title::after {
  content: '';
  display: block;
  width: 100px;
  height: 4px;
  background: #4caf50;
  margin: 15px auto;
  border-radius: 2px;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 30px;
  margin-bottom: 60px;
}

.feature-card {
  background: white;
  padding: 30px;
  border-radius: 15px;
  text-align: center;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.08);
  transition: all 0.3s;
}

.feature-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.15);
}

.feature-icon {
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, #e8f5e8 0%, #c8e6c9 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 20px;
}

.feature-icon i {
  font-size: 2.5rem;
  color: #2e7d32;
}

.feature-card h3 {
  color: #2e7d32;
  font-size: 1.4rem;
  margin-bottom: 15px;
}

.feature-card p {
  color: #666;
  line-height: 1.6;
}

/* Призыв к действию */
.cta-section {
  background: linear-gradient(135deg, #2e7d32 0%, #1b5e20 100%);
  border-radius: 20px;
  padding: 60px 40px;
  text-align: center;
  color: white;
}

.cta-content h2 {
  font-size: 2.5rem;
  margin-bottom: 20px;
  color: white;
}

.cta-content p {
  font-size: 1.2rem;
  opacity: 0.9;
  margin-bottom: 40px;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
}

.cta-buttons {
  display: flex;
  gap: 20px;
  justify-content: center;
  flex-wrap: wrap;
}

.btn-primary {
  background: white;
  color: #2e7d32;
}

.btn-primary:hover {
  background: #f5f5f5;
  color: #1b5e20;
}

.btn-secondary {
  background: transparent;
  color: white;
  border: 2px solid white;
}

.btn-secondary:hover {
  background: rgba(255, 255, 255, 0.1);
}

.btn-large {
  padding: 18px 40px;
  font-size: 1.1rem;
  border-radius: 30px;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  transition: all 0.3s;
  font-weight: 600;
}

@media (max-width: 768px) {
  .hero-section {
    grid-template-columns: 1fr;
    text-align: center;
    padding: 30px 20px;
  }
  
  .hero-title {
    font-size: 2rem;
  }
  
  .hero-image i {
    font-size: 8rem;
  }
  
  .alert {
    flex-direction: column;
    text-align: center;
  }
  
  .features-grid {
    grid-template-columns: 1fr;
  }
  
  .cta-buttons {
    flex-direction: column;
  }
  
  .btn-large {
    width: 100%;
    justify-content: center;
  }
}
</style>