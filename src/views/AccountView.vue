<template>
  <div class="account-view">
    <div class="page-header">
      <h1>Личный кабинет</h1>
      <p class="subtitle">Управление вашими записями на приём</p>
      <div class="user-stats">
        <div class="stat-card">
          <div class="stat-icon">
            <i class="fas fa-calendar-check"></i>
          </div>
          <div class="stat-info">
            <div class="stat-value">{{ activeAppointmentsCount }}</div>
            <div class="stat-label">Активных записей</div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon">
            <i class="fas fa-history"></i>
          </div>
          <div class="stat-info">
            <div class="stat-value">{{ totalAppointmentsCount }}</div>
            <div class="stat-label">Всего записей</div>
          </div>
        </div>
      </div>
    </div>

    <div v-if="appointments.length === 0" class="empty-state">
      <div class="empty-icon">
        <i class="fas fa-calendar-times"></i>
      </div>
      <h2>У вас пока нет записей</h2>
      <p>Запишитесь на приём к нашему специалисту и мы позаботимся о вашей улыбке</p>
      <router-link to="/doctors" class="btn btn-primary btn-large">
        <i class="fas fa-calendar-plus"></i>
        Записаться на приём
      </router-link>
    </div>

    <div v-else class="appointments-container">
      <div class="appointments-controls">
        <div class="filter-section">
          <label>Фильтр по статусу:</label>
          <div class="filter-buttons">
            <button 
              v-for="filter in statusFilters"
              :key="filter.value"
              @click="setStatusFilter(filter.value)"
              class="filter-btn"
              :class="{ active: activeStatusFilter === filter.value }"
            >
              {{ filter.label }}
            </button>
          </div>
        </div>
        
        <div class="sort-section">
          <label>Сортировка:</label>
          <select v-model="sortBy" class="sort-select">
            <option value="dateDesc">По дате (сначала новые)</option>
            <option value="dateAsc">По дате (сначала старые)</option>
            <option value="doctor">По врачу (А-Я)</option>
          </select>
        </div>
      </div>

      <div class="appointments-list">
        <transition-group name="list" tag="div">
          <div 
            v-for="appointment in filteredAndSortedAppointments"
            :key="appointment.id"
            class="appointment-card"
            :class="appointment.status.toLowerCase()"
          >
            <div class="appointment-header">
              <div class="appointment-title">
                <h3>{{ appointment.doctorName }}</h3>
                <span class="appointment-specialization">{{ getDoctorSpecialization(appointment.doctorName) }}</span>
              </div>
              <div class="appointment-status">
                <span class="status-badge" :class="appointment.status.toLowerCase()">
                  {{ getStatusText(appointment.status) }}
                </span>
                <span class="appointment-id">ID: #{{ appointment.id.toString().slice(-6) }}</span>
              </div>
            </div>
            
            <div class="appointment-details">
              <div class="detail-item">
                <i class="fas fa-calendar"></i>
                <div>
                  <div class="detail-label">Дата</div>
                  <div class="detail-value">{{ formatDate(appointment.date) }}</div>
                </div>
              </div>
              
              <div class="detail-item">
                <i class="fas fa-clock"></i>
                <div>
                  <div class="detail-label">Время</div>
                  <div class="detail-value">{{ appointment.time }}</div>
                </div>
              </div>
              
              <div class="detail-item">
                <i class="fas fa-file-medical"></i>
                <div>
                  <div class="detail-label">Запись создана</div>
                  <div class="detail-value">{{ formatDateTime(appointment.createdAt) }}</div>
                </div>
              </div>
            </div>
            
            <div class="appointment-actions">
              <button 
                v-if="appointment.status === 'Подтверждена' && !isPastAppointment(appointment.date)"
                @click="cancelAppointment(appointment.id)"
                class="btn btn-cancel"
              >
                <i class="fas fa-times-circle"></i>
                Отменить запись
              </button>
              
              <button 
                v-if="appointment.status === 'Подтверждена' && !isPastAppointment(appointment.date)"
                @click="remindAppointment(appointment)"
                class="btn btn-remind"
              >
                <i class="fas fa-bell"></i>
                Напомнить
              </button>
              
              <button 
                v-if="appointment.status === 'Отменена'"
                @click="deleteAppointment(appointment.id)"
                class="btn btn-delete"
              >
                <i class="fas fa-trash"></i>
                Удалить
              </button>
              
              <button 
                v-if="isPastAppointment(appointment.date) && appointment.status === 'Подтверждена'"
                @click="leaveReview(appointment)"
                class="btn btn-review"
              >
                <i class="fas fa-star"></i>
                Оставить отзыв
              </button>
            </div>
          </div>
        </transition-group>
      </div>

      <div class="appointments-stats">
        <div class="stats-summary">
          <h3>Статистика записей</h3>
          <div class="stats-grid">
            <div class="stat-item">
              <div class="stat-value">{{ confirmedAppointmentsCount }}</div>
              <div class="stat-label">Подтверждено</div>
            </div>
            <div class="stat-item">
              <div class="stat-value">{{ cancelledAppointmentsCount }}</div>
              <div class="stat-label">Отменено</div>
            </div>
            <div class="stat-item">
              <div class="stat-value">{{ upcomingAppointmentsCount }}</div>
              <div class="stat-label">Предстоящие</div>
            </div>
            <div class="stat-item">
              <div class="stat-value">{{ pastAppointmentsCount }}</div>
              <div class="stat-label">Прошедшие</div>
            </div>
          </div>
        </div>
        
        <div class="quick-actions">
          <h3>Быстрые действия</h3>
          <div class="action-buttons">
            <router-link to="/doctors" class="btn btn-action">
              <i class="fas fa-calendar-plus"></i>
              Новая запись
            </router-link>
            <button @click="exportAppointments" class="btn btn-action">
              <i class="fas fa-download"></i>
              Экспорт записей
            </button>
            <button @click="clearHistory" class="btn btn-action">
              <i class="fas fa-trash-alt"></i>
              Очистить историю
            </button>
          </div>
        </div>
      </div>
    </div>

    <div v-if="showReviewModal" class="review-modal-overlay" @click="closeReviewModal">
      <div class="review-modal" @click.stop>
        <div class="modal-header">
          <h3>Оставить отзыв</h3>
          <button @click="closeReviewModal" class="modal-close">
            <i class="fas fa-times"></i>
          </button>
        </div>
        <div class="modal-content">
          <div class="review-doctor-info">
            <h4>{{ reviewAppointment?.doctorName }}</h4>
            <p>Приём состоялся: {{ reviewAppointment ? formatDate(reviewAppointment.date) : '' }}</p>
          </div>
          
          <div class="review-form">
            <div class="rating-section">
              <label>Оценка:</label>
              <div class="stars-rating">
                <i 
                  v-for="star in 5" 
                  :key="star"
                  :class="['fas', 'fa-star', { 'active': star <= reviewRating }]"
                  @click="reviewRating = star"
                ></i>
              </div>
            </div>
            
            <div class="review-text-section">
              <label for="reviewText">Ваш отзыв:</label>
              <textarea 
                id="reviewText"
                v-model="reviewText"
                placeholder="Поделитесь вашими впечатлениями от приёма..."
                rows="4"
              ></textarea>
            </div>
            
            <button @click="submitReview" class="btn btn-submit-review">
              <i class="fas fa-paper-plane"></i>
              Отправить отзыв
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
// Импорты
import { ref, computed, onMounted } from 'vue'
import { useAppStore } from '../stores'

// Инициализация стора
const appStore = useAppStore()

// Реактивные переменные
const activeStatusFilter = ref('all') // Активный фильтр по статусу
const sortBy = ref('dateDesc') // Поле для сортировки
const showReviewModal = ref(false) // Видимость модалки отзыва
const reviewAppointment = ref(null) // Выбранная запись для отзыва
const reviewRating = ref(0) // Рейтинг отзыва
const reviewText = ref('') // Текст отзыва

// Фильтры статусов
const statusFilters = [
  { label: 'Все', value: 'all' },
  { label: 'Подтверждены', value: 'Подтверждена' },
  { label: 'Отменены', value: 'Отменена' }
]

// Вычисляемые свойства
const appointments = computed(() => appStore.appointments) // Все записи
const totalAppointmentsCount = computed(() => appointments.value.length) // Общее количество
const activeAppointmentsCount = computed(() => 
  appointments.value.filter(a => a.status === 'Подтверждена').length
) // Количество подтверждённых

const confirmedAppointmentsCount = computed(() =>
  appointments.value.filter(a => a.status === 'Подтверждена').length
) // Подтверждённые записи

const cancelledAppointmentsCount = computed(() =>
  appointments.value.filter(a => a.status === 'Отменена').length
) // Отменённые записи

const upcomingAppointmentsCount = computed(() =>
  appointments.value.filter(a => 
    a.status === 'Подтверждена' && !isPastAppointment(a.date)
  ).length
) // Предстоящие записи

const pastAppointmentsCount = computed(() =>
  appointments.value.filter(a => 
    a.status === 'Подтверждена' && isPastAppointment(a.date)
  ).length
) // Прошедшие записи

// Фильтрованные и отсортированные записи
const filteredAndSortedAppointments = computed(() => {
  let result = [...appointments.value]
  
  // Фильтрация по статусу
  if (activeStatusFilter.value !== 'all') {
    result = result.filter(a => a.status === activeStatusFilter.value)
  }
  
  // Сортировка
  result.sort((a, b) => {
    switch (sortBy.value) {
      case 'dateDesc': // По дате (новые сначала)
        return new Date(b.date) - new Date(a.date)
      case 'dateAsc': // По дате (старые сначала)
        return new Date(a.date) - new Date(b.date)
      case 'doctor': // По имени врача
        return a.doctorName.localeCompare(b.doctorName)
      default:
        return 0
    }
  })
  
  return result
})

// Функции
function setStatusFilter(status) {
  activeStatusFilter.value = status // Установка фильтра
}

function getDoctorSpecialization(doctorName) {
  const doctor = appStore.doctors.find(d => d.name === doctorName)
  return doctor ? doctor.specialization : 'Стоматолог' // Специализация врача
}

function getStatusText(status) {
  const statusTexts = {
    'Подтверждена': 'Подтверждена',
    'Отменена': 'Отменена'
  }
  return statusTexts[status] || status // Текст статуса
}

function formatDate(dateString) {
  const date = new Date(dateString)
  return date.toLocaleDateString('ru-RU', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }) // Форматирование даты
}

function formatDateTime(dateTimeString) {
  const date = new Date(dateTimeString)
  return date.toLocaleString('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }) // Форматирование даты и времени
}

function isPastAppointment(dateString) {
  const appointmentDate = new Date(dateString)
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return appointmentDate < today // Проверка, прошла ли запись
}

function cancelAppointment(id) {
  if (confirm('Вы уверены, что хотите отменить эту запись?')) {
    appStore.cancelAppointment(id) // Отмена записи
  }
}

function deleteAppointment(id) {
  if (confirm('Вы уверены, что хотите удалить эту запись?')) {
    appStore.deleteAppointment(id) // Удаление записи
  }
}

function remindAppointment(appointment) {
  const reminderTime = new Date(`${appointment.date}T${appointment.time}`)
  const now = new Date()
  const diffHours = Math.floor((reminderTime - now) / (1000 * 60 * 60))
  
  if (diffHours > 0) {
    alert(`Напоминание установлено! Мы напомним вам о приёме за ${diffHours} часа(ов).`)
  } else {
    alert('Этот приём уже должен был состояться.')
  } // Установка напоминания
}

function leaveReview(appointment) {
  reviewAppointment.value = appointment
  reviewRating.value = 0
  reviewText.value = ''
  showReviewModal.value = true // Открытие модалки отзыва
}

function closeReviewModal() {
  showReviewModal.value = false
  reviewAppointment.value = null // Закрытие модалки
}

function submitReview() {
  if (reviewRating.value === 0) {
    alert('Пожалуйста, поставьте оценку')
    return
  }
  
  const reviewData = {
    appointmentId: reviewAppointment.value.id,
    doctorName: reviewAppointment.value.doctorName,
    rating: reviewRating.value,
    text: reviewText.value,
    date: new Date().toISOString()
  }

  console.log('Отзыв отправлен:', reviewData)
  
  alert('Спасибо за ваш отзыв!')
  closeReviewModal() // Отправка отзыва
}

function exportAppointments() {
  const dataStr = JSON.stringify(appointments.value, null, 2)
  const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr)
  
  const exportFileDefaultName = `записи_стоматология_вильдан_${new Date().toISOString().split('T')[0]}.json`
  
  const linkElement = document.createElement('a')
  linkElement.setAttribute('href', dataUri)
  linkElement.setAttribute('download', exportFileDefaultName)
  linkElement.click() // Экспорт записей в JSON
}

function clearHistory() {
  if (confirm('Вы уверены, что хотите удалить все отменённые записи?')) {
    const cancelledIds = appointments.value
      .filter(a => a.status === 'Отменена')
      .map(a => a.id)
    
    cancelledIds.forEach(id => {
      appStore.deleteAppointment(id)
    })
    
    alert('История очищена') // Очистка истории
  }
}

// Хук жизненного цикла
onMounted(() => {
  console.log('AccountView mounted')
  console.log('Appointments count:', appointments.value.length) // Логи при монтировании
})
</script>

<style scoped>
.account-view {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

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

.user-stats {
  display: flex;
  justify-content: center;
  gap: 30px;
  flex-wrap: wrap;
}

.stat-card {
  display: flex;
  align-items: center;
  gap: 20px;
  background: white;
  padding: 25px;
  border-radius: 15px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.08);
  min-width: 200px;
}

.stat-icon {
  width: 60px;
  height: 60px;
  background: linear-gradient(135deg, #e8f5e8 0%, #c8e6c9 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.stat-icon i {
  font-size: 1.8rem;
  color: #2e7d32;
}

.stat-value {
  font-size: 2rem;
  font-weight: bold;
  color: #2e7d32;
  margin-bottom: 5px;
}

.stat-label {
  color: #666;
  font-size: 0.9rem;
}

.empty-state {
  text-align: center;
  padding: 80px 40px;
  background: white;
  border-radius: 20px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
}

.empty-icon {
  font-size: 5rem;
  color: #e0e0e0;
  margin-bottom: 30px;
}

.empty-state h2 {
  color: #666;
  margin-bottom: 15px;
}

.empty-state p {
  color: #888;
  max-width: 500px;
  margin: 0 auto 30px;
  line-height: 1.6;
}

.appointments-controls {
  background: white;
  padding: 25px;
  border-radius: 15px;
  margin-bottom: 30px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.08);
}

.filter-section,
.sort-section {
  margin-bottom: 20px;
}

.filter-section:last-child,
.sort-section:last-child {
  margin-bottom: 0;
}

.filter-section label,
.sort-section label {
  display: block;
  color: #444;
  font-weight: 600;
  margin-bottom: 10px;
}

.filter-buttons {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.filter-btn {
  background: #f5f5f5;
  border: none;
  padding: 10px 20px;
  border-radius: 20px;
  cursor: pointer;
  font-size: 0.9rem;
  font-weight: 500;
  transition: all 0.3s;
}

.filter-btn:hover {
  background: #e0e0e0;
}

.filter-btn.active {
  background: #2e7d32;
  color: white;
}

.sort-select {
  padding: 12px 20px;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 1rem;
  width: 100%;
  max-width: 300px;
  background: white;
  cursor: pointer;
}

.sort-select:focus {
  outline: none;
  border-color: #2e7d32;
}

/* Список записей */
.appointments-list {
  margin-bottom: 40px;
}

.appointment-card {
  background: white;
  border-radius: 15px;
  padding: 30px;
  margin-bottom: 20px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.08);
  transition: all 0.3s;
  border-left: 5px solid #2e7d32;
}

.appointment-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
}

.appointment-card.отменена {
  border-left-color: #f44336;
  opacity: 0.8;
}

.appointment-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 25px;
  flex-wrap: wrap;
  gap: 15px;
}

.appointment-title h3 {
  color: #2e7d32;
  font-size: 1.4rem;
  margin-bottom: 5px;
}

.appointment-specialization {
  color: #666;
  font-size: 0.9rem;
}

.appointment-status {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 5px;
}

.status-badge {
  padding: 6px 15px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.status-badge.подтверждена {
  background: #e8f5e8;
  color: #2e7d32;
}

.status-badge.отменена {
  background: #ffebee;
  color: #c62828;
}

.appointment-id {
  color: #888;
  font-size: 0.8rem;
}

.appointment-details {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 25px;
  margin-bottom: 25px;
}

.detail-item {
  display: flex;
  align-items: center;
  gap: 15px;
}

.detail-item i {
  font-size: 1.5rem;
  color: #2e7d32;
  width: 30px;
}

.detail-label {
  color: #666;
  font-size: 0.9rem;
  margin-bottom: 2px;
}

.detail-value {
  color: #333;
  font-weight: 600;
  font-size: 1.1rem;
}

.appointment-actions {
  display: flex;
  gap: 15px;
  flex-wrap: wrap;
}

.btn {
  padding: 10px 20px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 0.9rem;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  transition: all 0.3s;
}

.btn-cancel {
  background: #ffebee;
  color: #c62828;
}

.btn-cancel:hover {
  background: #ffcdd2;
}

.btn-remind {
  background: #fff3e0;
  color: #ef6c00;
}

.btn-remind:hover {
  background: #ffe0b2;
}

.btn-delete {
  background: #f5f5f5;
  color: #666;
}

.btn-delete:hover {
  background: #e0e0e0;
}

.btn-review {
  background: #fffde7;
  color: #fbc02d;
}

.btn-review:hover {
  background: #fff9c4;
}

.appointments-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
  margin-bottom: 40px;
}

.stats-summary,
.quick-actions {
  background: white;
  padding: 30px;
  border-radius: 15px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.08);
}

.stats-summary h3,
.quick-actions h3 {
  color: #2e7d32;
  margin-bottom: 20px;
  font-size: 1.4rem;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.stat-item {
  text-align: center;
  padding: 15px;
  background: #f9f9f9;
  border-radius: 10px;
}

.stat-item .stat-value {
  font-size: 1.8rem;
  margin-bottom: 5px;
}

.stat-item .stat-label {
  font-size: 0.9rem;
  color: #666;
}

.action-buttons {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.btn-action {
  background: #f5f5f5;
  color: #2e7d32;
  text-align: left;
  justify-content: flex-start;
}

.btn-action:hover {
  background: #e8f5e8;
}
.list-move,
.list-enter-active,
.list-leave-active {
  transition: all 0.5s ease;
}

.list-enter-from,
.list-leave-to {
  opacity: 0;
  transform: translateY(30px);
}

.list-leave-active {
  position: absolute;
}

.review-modal-overlay {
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

.review-modal {
  background: white;
  border-radius: 20px;
  width: 90%;
  max-width: 600px;
  max-height: 90vh;
  overflow-y: auto;
  animation: slideUp 0.3s;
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

.review-doctor-info {
  margin-bottom: 30px;
  text-align: center;
}

.review-doctor-info h4 {
  color: #2e7d32;
  font-size: 1.5rem;
  margin-bottom: 5px;
}

.review-doctor-info p {
  color: #666;
}

.review-form {
  display: flex;
  flex-direction: column;
  gap: 25px;
}

.rating-section label,
.review-text-section label {
  display: block;
  color: #444;
  font-weight: 600;
  margin-bottom: 10px;
}

.stars-rating {
  display: flex;
  gap: 10px;
  font-size: 2rem;
}

.stars-rating i {
  color: #ddd;
  cursor: pointer;
  transition: color 0.3s;
}

.stars-rating i.active {
  color: #ffc107;
}

.review-text-section textarea {
  width: 100%;
  padding: 15px;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 1rem;
  font-family: inherit;
  resize: vertical;
}

.review-text-section textarea:focus {
  outline: none;
  border-color: #2e7d32;
}

.btn-submit-review {
  background: linear-gradient(135deg, #2e7d32 0%, #4caf50 100%);
  color: white;
  padding: 15px;
  font-size: 1.1rem;
  justify-content: center;
}

.btn-submit-review:hover:not(:disabled) {
  background: linear-gradient(135deg, #1b5e20 0%, #2e7d32 100%);
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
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

@media (max-width: 768px) {
  .user-stats {
    flex-direction: column;
    align-items: center;
  }
  
  .stat-card {
    width: 100%;
    max-width: 300px;
  }
  
  .appointment-header {
    flex-direction: column;
    align-items: flex-start;
  }
  
  .appointment-status {
    align-items: flex-start;
  }
  
  .appointment-details {
    grid-template-columns: 1fr;
  }
  
  .appointment-actions {
    flex-direction: column;
  }
  
  .btn {
    width: 100%;
    justify-content: center;
  }
  
  .stats-grid {
    grid-template-columns: 1fr;
  }
}
</style>