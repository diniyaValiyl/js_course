<template>
  <div class="doctors-view">
    <div class="page-header">
      <h1>Наши врачи</h1>
      <p class="subtitle">Профессионалы с многолетним опытом работы</p>
      <div class="stats">
        <div class="stat-item">
          <i class="fas fa-user-md"></i>
          <span>{{ doctors.length }} специалистов</span>
        </div>
        <div class="stat-item">
          <i class="fas fa-clock"></i>
          <span>Средний стаж {{ averageExperience }} лет</span>
        </div>
      </div>
    </div>

    <div class="filters-section">
      <div class="search-box">
        <i class="fas fa-search"></i>
        <input 
          v-model="searchQuery"
          type="text" 
          placeholder="Поиск врача по имени или специализации..."
          class="search-input"
        >
      </div>
      
      <div class="filter-buttons">
        <button 
          v-for="filter in filters"
          :key="filter.value"
          @click="setFilter(filter.value)"
          class="filter-btn"
          :class="{ active: activeFilter === filter.value }"
        >
          {{ filter.label }}
        </button>
      </div>
    </div>

    <div class="doctors-grid">
      <DoctorCard
        v-for="doctor in filteredDoctors"
        :key="doctor.id"
        :doctor="doctor"
        :is-selected="selectedDoctorId === doctor.id"
        @select="selectDoctor(doctor.id)"
        @card-click="showDoctorDetails(doctor)"
      />
    </div>

    <div v-if="filteredDoctors.length === 0" class="no-doctors">
      <i class="fas fa-user-md"></i>
      <h3>Врачи не найдены</h3>
      <p>Попробуйте изменить параметры поиска</p>
      <button @click="resetFilters" class="btn btn-secondary">
        Сбросить фильтры
      </button>
    </div>

    <transition name="slide-fade">
      <div v-if="selectedDoctor" class="appointment-section">
        <div class="section-header">
          <h2>Запись на приём</h2>
          <button @click="clearSelection" class="btn-close">
            <i class="fas fa-times"></i>
          </button>
        </div>
        
        <AppointmentForm
          :doctor="selectedDoctor"
          @submit="makeAppointment"
        />
      </div>
    </transition>

    <div v-if="selectedDoctorDetails" class="doctor-modal-overlay" @click="closeDoctorDetails">
      <div class="doctor-modal" @click.stop>
        <div class="modal-header">
          <h3>Подробная информация</h3>
          <button @click="closeDoctorDetails" class="modal-close">
            <i class="fas fa-times"></i>
          </button>
        </div>
        <div class="modal-content">
          <div class="modal-doctor-info">
            <div class="modal-photo">
              <img :src="selectedDoctorDetails.photo" :alt="selectedDoctorDetails.name" @error="useDefaultPhoto">
            </div>
            <div class="modal-details">
              <h4>{{ selectedDoctorDetails.name }}</h4>
              <p class="modal-specialization">{{ selectedDoctorDetails.specialization }}</p>
              <p class="modal-experience">Стаж работы: {{ selectedDoctorDetails.experience }} лет</p>
              
              <div class="modal-skills">
                <h5>Специализация:</h5>
                <ul>
                  <li v-for="skill in getDoctorSkills(selectedDoctorDetails)" :key="skill">
                    <i class="fas fa-check"></i> {{ skill }}
                  </li>
                </ul>
              </div>
              
              <button @click="selectDoctor(selectedDoctorDetails.id)" class="btn btn-primary">
                <i class="fas fa-calendar-alt"></i>
                Записаться к этому врачу
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from '../stores'
import DoctorCard from '../components/DoctorCard.vue'
import AppointmentForm from '../components/AppointmentForm.vue'

// Хранилище
const appStore = useAppStore()
const router = useRouter()

// Реактивные данные
const searchQuery = ref('')
const activeFilter = ref('all')
const selectedDoctorDetails = ref(null)

// Фильтры
const filters = [
  { label: 'Все врачи', value: 'all' },
  { label: 'Хирурги', value: 'хирург' },
  { label: 'Терапевты', value: 'терапевт' },
  { label: 'Ортодонты', value: 'ортодонт' },
  { label: 'Детские', value: 'детский' }
]

// Вычисляемые свойства
const selectedDoctor = computed(() => appStore.selectedDoctor)
const selectedDoctorId = computed(() => appStore.selectedDoctorId)
const doctors = computed(() => appStore.doctors)

const averageExperience = computed(() => {
  const total = doctors.value.reduce((sum, doctor) => sum + doctor.experience, 0)
  return Math.round(total / doctors.value.length)
})

const filteredDoctors = computed(() => {
  let result = [...doctors.value]
  
  // Поиск по запросу
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    result = result.filter(doctor => 
      doctor.name.toLowerCase().includes(query) ||
      doctor.specialization.toLowerCase().includes(query)
    )
  }
  
  // Фильтрация по специализации
  if (activeFilter.value !== 'all') {
    result = result.filter(doctor => 
      doctor.specialization.toLowerCase().includes(activeFilter.value)
    )
  }
  
  return result
})

// Методы
function setFilter(filter) {
  activeFilter.value = filter
}

function resetFilters() {
  searchQuery.value = ''
  activeFilter.value = 'all'
}

function selectDoctor(id) {
  appStore.selectDoctor(id)
  selectedDoctorDetails.value = null
  scrollToAppointmentForm()
}

function clearSelection() {
  appStore.selectDoctor(null)
}

function showDoctorDetails(doctor) {
  selectedDoctorDetails.value = doctor
}

function closeDoctorDetails() {
  selectedDoctorDetails.value = null
}

function getDoctorSkills(doctor) {
  const skills = {
    'Хирург-имплантолог': ['Имплантация зубов', 'Удаление зубов', 'Костная пластика'],
    'Ортодонт': ['Брекет-системы', 'Элайнеры', 'Исправление прикуса'],
    'Терапевт-стоматолог': ['Лечение кариеса', 'Эндодонтия', 'Реставрация зубов'],
    'Детский стоматолог': ['Лечение молочных зубов', 'Профилактика', 'Герметизация фиссур']
  }
  
  return skills[doctor.specialization] || ['Консультация', 'Диагностика', 'Лечение']
}

function useDefaultPhoto(event) {
  event.target.src = 'https://via.placeholder.com/300x300/2e7d32/ffffff?text=Doctor'
}

function makeAppointment(appointmentData) {
  appStore.addAppointment({
    doctorName: appointmentData.doctor.name,
    date: appointmentData.date,
    time: appointmentData.time
  })
  
  alert(`Успешно записаны к ${appointmentData.doctor.name} на ${formatDate(appointmentData.date)} в ${appointmentData.time}`)
  
  clearSelection()
  router.push('/account')
}

function formatDate(dateString) {
  const date = new Date(dateString)
  return date.toLocaleDateString('ru-RU', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

function scrollToAppointmentForm() {
  setTimeout(() => {
    const element = document.querySelector('.appointment-section')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, 100)
}

// Инициализация
onMounted(() => {
  // Логирование для отладки
  console.log('DoctorsView mounted')
  console.log('Doctors count:', doctors.value.length)
})
</script>



















<style scoped>
.doctors-view {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

/* Заголовок страницы */
.page-header {
  text-align: center;
  margin-bottom: 40px;
}

.page-header h1 {
  color: #2e7d32;
  font-size: 2.5rem;
  margin-bottom: 10px;
}

.subtitle {
  color: #666;
  font-size: 1.2rem;
  margin-bottom: 30px;
}

.stats {
  display: flex;
  justify-content: center;
  gap: 30px;
  flex-wrap: wrap;
}

.stat-item {
  display: flex;
  align-items: center;
  gap: 10px;
  background: #e8f5e8;
  padding: 15px 25px;
  border-radius: 10px;
  color: #2e7d32;
  font-weight: 600;
}

.stat-item i {
  font-size: 1.5rem;
}

/* Фильтры */
.filters-section {
  background: white;
  padding: 25px;
  border-radius: 15px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.08);
  margin-bottom: 40px;
}

.search-box {
  display: flex;
  align-items: center;
  gap: 15px;
  background: #f5f5f5;
  padding: 15px 20px;
  border-radius: 10px;
  margin-bottom: 20px;
}

.search-box i {
  color: #666;
}

.search-input {
  flex: 1;
  border: none;
  background: transparent;
  font-size: 1rem;
  outline: none;
}

.filter-buttons {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.filter-btn {
  background: #e0e0e0;
  border: none;
  padding: 10px 20px;
  border-radius: 20px;
  cursor: pointer;
  font-size: 0.9rem;
  font-weight: 500;
  transition: all 0.3s;
}

.filter-btn:hover {
  background: #d5d5d5;
}

.filter-btn.active {
  background: #2e7d32;
  color: white;
}

/* Сетка врачей */
.doctors-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 30px;
  margin-bottom: 50px;
}

/* Сообщение, если нет врачей */
.no-doctors {
  text-align: center;
  padding: 60px 20px;
  background: #f9f9f9;
  border-radius: 15px;
  margin-bottom: 40px;
}

.no-doctors i {
  font-size: 4rem;
  color: #ccc;
  margin-bottom: 20px;
}

.no-doctors h3 {
  color: #666;
  margin-bottom: 10px;
}

.no-doctors p {
  color: #888;
  margin-bottom: 30px;
}

/* Секция записи */
.appointment-section {
  background: white;
  padding: 30px;
  border-radius: 15px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  margin-bottom: 40px;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 25px;
}

.section-header h2 {
  color: #2e7d32;
  margin: 0;
}

.btn-close {
  background: #f5f5f5;
  border: none;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s;
}

.btn-close:hover {
  background: #e0e0e0;
}

/* Анимации */
.slide-fade-enter-active {
  transition: all 0.3s ease-out;
}

.slide-fade-leave-active {
  transition: all 0.3s cubic-bezier(1, 0.5, 0.8, 1);
}

.slide-fade-enter-from,
.slide-fade-leave-to {
  transform: translateY(20px);
  opacity: 0;
}

/* Модальное окно с деталями врача */
.doctor-modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2000;
  animation: fadeIn 0.3s;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.doctor-modal {
  background: white;
  border-radius: 20px;
  width: 90%;
  max-width: 800px;
  max-height: 90vh;
  overflow-y: auto;
  animation: slideUp 0.3s;
}

@keyframes slideUp {
  from {
    transform: translateY(50px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 25px 30px;
  border-bottom: 1px solid #eee;
}

.modal-header h3 {
  color: #2e7d32;
  margin: 0;
}

.modal-close {
  background: none;
  border: none;
  font-size: 1.5rem;
  color: #666;
  cursor: pointer;
  padding: 5px;
  transition: color 0.3s;
}

.modal-close:hover {
  color: #333;
}

.modal-content {
  padding: 30px;
}

.modal-doctor-info {
  display: grid;
  grid-template-columns: 300px 1fr;
  gap: 40px;
  align-items: start;
}

.modal-photo {
  width: 300px;
  height: 300px;
  background: linear-gradient(135deg, #e8f5e8, #c8e6c9);
  border-radius: 15px;
  overflow: hidden;
}

.modal-photo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.modal-details h4 {
  color: #2e7d32;
  font-size: 1.8rem;
  margin-bottom: 10px;
}

.modal-specialization {
  color: #666;
  font-size: 1.2rem;
  font-weight: 600;
  margin-bottom: 10px;
}

.modal-experience {
  color: #888;
  margin-bottom: 25px;
  font-size: 1.1rem;
}

.modal-skills h5 {
  color: #2e7d32;
  margin-bottom: 15px;
  font-size: 1.3rem;
}

.modal-skills ul {
  list-style: none;
  padding: 0;
  margin-bottom: 30px;
}

.modal-skills li {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
  color: #444;
}

.modal-skills li i {
  color: #2e7d32;
}

@media (max-width: 992px) {
  .modal-doctor-info {
    grid-template-columns: 1fr;
  }
  
  .modal-photo {
    width: 100%;
    height: 250px;
  }
}

@media (max-width: 768px) {
  .filters-section {
    padding: 20px;
  }
  
  .doctors-grid {
    grid-template-columns: 1fr;
  }
  
  .stats {
    flex-direction: column;
    align-items: center;
  }
}
</style>