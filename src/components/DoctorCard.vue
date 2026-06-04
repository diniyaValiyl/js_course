<template>
  <div 
    class="doctor-card"
    :class="{ selected: isSelected }"
    @click="$emit('card-click', doctor)"
  >
    <div class="doctor-photo">
      <div v-if="!hasPhoto" class="photo-placeholder">
        <span>{{ doctor.initials }}</span>
      </div>
      <img 
        v-else
        :src="doctor.photo" 
        :alt="doctor.name"
        @error="handlePhotoError"
      >
    </div>
    
    <div class="doctor-info">
      <div class="doctor-header">
        <h3 class="doctor-name">{{ doctor.name }}</h3>
        <span class="doctor-badge" :style="{ backgroundColor: getExpColor(doctor.experience) }">
          {{ doctor.experience }}+ лет
        </span>
      </div>
      
      <p class="specialization">{{ doctor.specialization }}</p>
      
      <div class="exp-bar">
        <div 
          class="exp-progress"
          :style="{
            width: progressWidth,
            backgroundColor: getExpColor(doctor.experience)
          }"
        ></div>
      </div>
      
      <div class="doctor-rating">
        <div class="stars">
          <i v-for="n in 5" :key="n" class="fas fa-star" :class="{ filled: n <= Math.min(doctor.experience / 3, 5) }"></i>
        </div>
        <span class="rating-text">Опыт: {{ doctor.experience }} лет</span>
      </div>
      
      <button 
        class="btn"
        :class="{ 'btn-selected': isSelected }"
        @click.stop="$emit('select', doctor.id)"
      >
        <i v-if="isSelected" class="fas fa-check"></i>
        {{ buttonText }}
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

// Props компонента
const props = defineProps({
  doctor: { type: Object, required: true }, // Данные врача
  isSelected: { type: Boolean, default: false } // Флаг выбора
})

// События компонента
const emit = defineEmits(['select', 'card-click'])

// Фото врача (есть/нет)
const hasPhoto = ref(true)

// Ширина прогресс-бара опыта (макс. 100%)
const progressWidth = computed(() => {
  return Math.min(props.doctor.experience * 5, 100) + '%'
})

// Текст кнопки выбора
const buttonText = computed(() => {
  return props.isSelected ? 'Выбран' : 'Выбрать врача'
})

// Цвет индикатора в зависимости от стажа
function getExpColor(experience) {
  if (experience > 10) return '#2e7d32' // >10 лет - зеленый
  if (experience > 5) return '#ff9800'  // 6-10 лет - оранжевый
  return '#2196f3'                      // ≤5 лет - синий
}

// Обработчик ошибки загрузки фото
function handlePhotoError() {
  hasPhoto.value = false
}
</script>

<style scoped>
.doctor-card {
  background: white;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  cursor: pointer;
}

.doctor-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 15px 30px rgba(0, 0, 0, 0.2);
}

.doctor-card.selected {
  border: 3px solid #2e7d32;
  box-shadow: 0 10px 25px rgba(46, 125, 50, 0.3);
}

.doctor-photo {
  height: 200px;
  background: linear-gradient(135deg, #2e7d32, #4caf50);
  position: relative;
  overflow: hidden;
}

.photo-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 3rem;
  font-weight: bold;
}

.doctor-photo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s;
}

.doctor-card:hover .doctor-photo img {
  transform: scale(1.1);
}

.doctor-info {
  padding: 20px;
}

.doctor-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 10px;
}

.doctor-name {
  color: #2e7d32;
  font-size: 1.3rem;
  margin: 0;
  flex: 1;
}

.doctor-badge {
  color: white;
  padding: 4px 10px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: bold;
  white-space: nowrap;
}

.specialization {
  color: #666;
  font-weight: 600;
  margin-bottom: 15px;
  font-size: 1.1rem;
}

.exp-bar {
  height: 6px;
  background: #e0e0e0;
  border-radius: 3px;
  margin: 15px 0;
  overflow: hidden;
}

.exp-progress {
  height: 100%;
  border-radius: 3px;
  transition: width 1s ease;
}

.doctor-rating {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
}

.stars {
  display: flex;
  gap: 2px;
}

.stars i {
  color: #ddd;
  font-size: 0.9rem;
}

.stars i.filled {
  color: #ffc107;
}

.rating-text {
  color: #666;
  font-size: 0.9rem;
}

.btn {
  width: 100%;
  padding: 12px;
  background: #2196f3;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.btn:hover {
  background: #1976d2;
  transform: translateY(-2px);
}

.btn-selected {
  background: #2e7d32;
}

.btn-selected:hover {
  background: #1b5e20;
}
</style>