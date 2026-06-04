<template>
  <div class="appointment-form">
    <div class="form-header">
      <h3>Запись на приём</h3>
      <p class="selected-doctor">
        <i class="fas fa-user-md"></i>
        Выбран врач: <strong>{{ doctor.name }}</strong>
      </p>
    </div>
    
    <div class="form-grid">
      <div class="form-group">
        <label for="date">
          <i class="fas fa-calendar"></i>
          Дата приёма:
        </label>
        <input 
          id="date"
          type="date" 
          v-model="appointmentDate" 
          :min="minDate" 
          :max="maxDate"
          @change="validateDate"
          class="form-input"
        >
      </div>
      
      <div class="form-group">
        <label for="time">
          <i class="fas fa-clock"></i>
          Время приёма:
        </label>
        <select 
          id="time"
          v-model="appointmentTime" 
          class="form-select"
        >
          <option value="">Выберите время</option>
          <option 
            v-for="time in timeSlots" 
            :key="time.value" 
            :value="time.value"
            :disabled="time.disabled"
          >
            {{ time.label }}
          </option>
        </select>
      </div>
    </div>
    
    <div v-if="dateError" class="error-message">
      <i class="fas fa-exclamation-circle"></i>
      {{ dateError }}
    </div>
    
    <div v-if="isFormValid" class="confirmation-info">
      <div class="confirmation-card">
        <h4>Подтверждение записи:</h4>
        <div class="confirmation-details">
          <p><strong>Врач:</strong> {{ doctor.name }}</p>
          <p><strong>Дата:</strong> {{ formattedDate }}</p>
          <p><strong>Время:</strong> {{ appointmentTime }}</p>
        </div>
      </div>
    </div>
    
    <button 
      class="btn btn-submit"
      @click="submitForm"
      :disabled="!isFormValid"
    >
      <i class="fas fa-calendar-check"></i>
      Подтвердить запись
    </button>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'

const props = defineProps({
  doctor: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['submit'])

// Данные формы
const appointmentDate = ref('')
const appointmentTime = ref('')
const dateError = ref('')

// Временные слоты
const timeSlots = ref([
  { value: '08:00', label: '08:00 - Утро', disabled: false },
  { value: '09:00', label: '09:00 - Утро', disabled: false },
  { value: '10:00', label: '10:00 - Утро', disabled: false },
  { value: '11:00', label: '11:00 - День', disabled: false },
  { value: '12:00', label: '12:00 - День', disabled: false },
  { value: '14:00', label: '14:00 - День', disabled: false },
  { value: '15:00', label: '15:00 - День', disabled: false },
  { value: '16:00', label: '16:00 - Вечер', disabled: false },
  { value: '17:00', label: '17:00 - Вечер', disabled: false },
  { value: '18:00', label: '18:00 - Вечер', disabled: false }
])

// Вычисляемые свойства
const minDate = computed(() => {
  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)
  return tomorrow.toISOString().split('T')[0]
})

const maxDate = computed(() => {
  const maxDate = new Date()
  maxDate.setMonth(maxDate.getMonth() + 3)
  return maxDate.toISOString().split('T')[0]
})

const isFormValid = computed(() => {
  return appointmentDate.value && 
         appointmentTime.value && 
         !dateError.value
})

const formattedDate = computed(() => {
  if (!appointmentDate.value) return ''
  const date = new Date(appointmentDate.value)
  return date.toLocaleDateString('ru-RU', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
})

// Методы
function validateDate() {
  if (!appointmentDate.value) {
    dateError.value = ''
    return
  }
  
  const selectedDate = new Date(appointmentDate.value)
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  
  const tomorrow = new Date(today)
  tomorrow.setDate(tomorrow.getDate() + 1)
  
  const maxAllowedDate = new Date(today)
  maxAllowedDate.setMonth(maxAllowedDate.getMonth() + 3)
  
  dateError.value = ''
  
  if (selectedDate < tomorrow) {
    dateError.value = 'Выберите дату не ранее завтрашнего дня'
  } else if (selectedDate > maxAllowedDate) {
    dateError.value = 'Запись доступна максимум на 3 месяца вперед'
  }
}

function submitForm() {
  if (!isFormValid.value) return
  
  const appointmentData = {
    doctor: props.doctor,
    date: appointmentDate.value,
    time: appointmentTime.value
  }
  
  emit('submit', appointmentData)
}

// Инициализация
onMounted(() => {
  appointmentDate.value = minDate.value
})
</script>

<style scoped>
.appointment-form {
  background: white;
  padding: 30px;
  border-radius: 15px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
}

.form-header {
  text-align: center;
  margin-bottom: 30px;
}

.form-header h3 {
  color: #2e7d32;
  font-size: 1.8rem;
  margin-bottom: 10px;
}

.selected-doctor {
  color: #666;
  font-size: 1.1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
}

.selected-doctor i {
  color: #2e7d32;
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 25px;
  margin-bottom: 25px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.form-group label {
  color: #444;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 8px;
}

.form-input,
.form-select {
  padding: 15px;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 1rem;
  transition: all 0.3s;
  background: white;
}

.form-input:focus,
.form-select:focus {
  outline: none;
  border-color: #2e7d32;
  box-shadow: 0 0 0 3px rgba(46, 125, 50, 0.1);
}

.error-message {
  background: #ffebee;
  color: #c62828;
  padding: 15px;
  border-radius: 8px;
  margin-bottom: 20px;
  border-left: 4px solid #c62828;
  display: flex;
  align-items: center;
  gap: 10px;
}

.confirmation-info {
  margin: 25px 0;
}

.confirmation-card {
  background: #e8f5e8;
  padding: 20px;
  border-radius: 10px;
  border-left: 4px solid #2e7d32;
}

.confirmation-card h4 {
  color: #2e7d32;
  margin-bottom: 15px;
}

.confirmation-details p {
  margin-bottom: 8px;
  color: #444;
}

.btn-submit {
  width: 100%;
  padding: 18px;
  background: linear-gradient(135deg, #2e7d32 0%, #4caf50 100%);
  color: white;
  border: none;
  border-radius: 10px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
}

.btn-submit:hover:not(:disabled) {
  background: linear-gradient(135deg, #1b5e20 0%, #2e7d32 100%);
  transform: translateY(-2px);
  box-shadow: 0 5px 20px rgba(46, 125, 50, 0.3);
}

.btn-submit:disabled {
  background: #cccccc;
  cursor: not-allowed;
}

@media (max-width: 768px) {
  .form-grid {
    grid-template-columns: 1fr;
  }
  
  .appointment-form {
    padding: 20px;
  }
}
</style>