<template>
  <header class="navbar">
    <div class="logo">
      <router-link to="/" class="logo-link">
        <div class="logo-image">
          <i class="fas fa-tooth"></i>
        </div>
        <div class="logo-text">
          <h1>Стоматология "Вильдан"</h1>
          <p class="clinic-experience">Более 15 лет опыта</p>
        </div>
      </router-link>
    </div>
    
    <nav class="nav-buttons">
      <router-link 
        v-for="link in navLinks" 
        :key="link.path"
        :to="link.path"
        class="nav-btn"
        :class="{ 'router-link-active': $route.path === link.path }"
      >
        <i :class="link.icon"></i>
        <span>{{ link.name }}</span>
      </router-link>
    </nav>
    
    <div class="mobile-menu-btn" @click="toggleMobileMenu">
      <i class="fas fa-bars"></i>
    </div>
  </header>
</template>

<script setup>
import { ref } from 'vue'

const navLinks = ref([
  { path: '/', name: 'Главная', icon: 'fas fa-home' },
  { path: '/doctors', name: 'Врачи', icon: 'fas fa-user-md' },
  { path: '/account', name: 'Мои записи', icon: 'fas fa-calendar-check' }
])

const isMobileMenuOpen = ref(false)

function toggleMobileMenu() {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}
</script>

<style scoped>
.navbar {
  background: linear-gradient(135deg, #2e7d32 0%, #1b5e20 100%);
  color: white;
  padding: 20px 30px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 4px 20px rgba(46, 125, 50, 0.3);
  position: sticky;
  top: 0;
  z-index: 1000;
}

.logo-link {
  display: flex;
  align-items: center;
  gap: 20px;
  text-decoration: none;
  color: inherit;
}

.logo-image {
  width: 60px;
  height: 60px;
  background: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #2e7d32;
  font-size: 2rem;
}

.logo-text h1 {
  font-size: 1.5rem;
  margin-bottom: 5px;
}

.clinic-experience {
  font-size: 0.9rem;
  opacity: 0.9;
}

.nav-buttons {
  display: flex;
  gap: 15px;
}

.nav-btn {
  background: rgba(255, 255, 255, 0.1);
  color: white;
  border: 2px solid rgba(255, 255, 255, 0.2);
  padding: 12px 25px;
  border-radius: 30px;
  cursor: pointer;
  font-size: 1rem;
  font-weight: 500;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 10px;
}

.nav-btn:hover {
  background: rgba(255, 255, 255, 0.2);
  transform: translateY(-2px);
}

.nav-btn.router-link-active {
  background: white;
  color: #2e7d32;
  font-weight: 600;
}

.mobile-menu-btn {
  display: none;
  font-size: 1.5rem;
  cursor: pointer;
}

@media (max-width: 768px) {
  .nav-buttons {
    display: none;
  }
  
  .mobile-menu-btn {
    display: block;
  }
}
</style>