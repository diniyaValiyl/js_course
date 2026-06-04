import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useAppStore = defineStore('app', () => {
  const doctors = ref([
    {
      id: 1,
      name: 'Эргашев А.Р.',
      specialization: 'Хирург-имплантолог',
      experience: 12,
      photo: '/images/ergashev.jpg',
      initials: 'ЭА'
    },
    {
      id: 2,
      name: 'Валиуллина Л.Н.',
      specialization: 'Ортодонт',
      experience: 8,
      photo: '/images/valiullina.jpg',
      initials: 'ВЛ'
    },
    {
      id: 3,
      name: 'Вильданов Р.Ш.',
      specialization: 'Терапевт-стоматолог',
      experience: 15,
      photo: '/images/vildanov.jpg',
      initials: 'ВР'
    },
    {
      id: 4,
      name: 'Гарифуллина А.М.',
      specialization: 'Детский стоматолог',
      experience: 6,
      photo: '/images/garifullina.jpg',
      initials: 'ГА'
    }
  ])

  const appointments = ref([])
  const selectedDoctorId = ref(null)

  const selectedDoctor = computed(() => {
    return doctors.value.find(d => d.id === selectedDoctorId.value)
  })

  const appointmentCount = computed(() => {
    return appointments.value.length
  })

  const activeAppointments = computed(() => {
    return appointments.value.filter(a => a.status === 'Подтверждена')
  })

  function selectDoctor(id) {
    selectedDoctorId.value = selectedDoctorId.value === id ? null : id
  }

  function addAppointment(appointmentData) {
    appointments.value.push({
      id: Date.now(),
      ...appointmentData,
      status: 'Подтверждена',
      createdAt: new Date().toISOString()
    })
  }

  function cancelAppointment(id) {
    const appointment = appointments.value.find(a => a.id === id)
    if (appointment) {
      appointment.status = 'Отменена'
    }
  }

  function deleteAppointment(id) {
    const index = appointments.value.findIndex(a => a.id === id)
    if (index !== -1) {
      appointments.value.splice(index, 1)
    }
  }

  return {
    doctors,
    appointments,
    selectedDoctorId,
    
    selectedDoctor,
    appointmentCount,
    activeAppointments,
    
    selectDoctor,
    addAppointment,
    cancelAppointment,
    deleteAppointment
  }
})