<template>
  <div class="main-body">
    <nav :class="['sidebar', { 'expanded': isExpanded }]">
      <div class="sidebar-header">
        <div 
          class="menu-icon" 
          @click="toggle"
          role="button"
          aria-label="Меню"
        ></div>
      </div>
       <div class="sidebar-nav">
        <ul>
          <li class="nav_item">
            <a href="#" class="nav_link nav_link--active">
              <span class="icon"></span>
              <span class="text">Заявки</span>
            </a>
          </li>
        </ul>
      </div>
    </nav>
    
     <main class="main-content">
      <h2 class="content_header">Заявки</h2>

      <div class="applications-table">
        <div class="table-header">
          <div class="table-header-title">Номер</div>
          <div class="table-header-title">Статус</div>
          <div class="table-header-title">Результат</div>
          <div class="table-header-title">Дата</div>
          <div class="table-header-title">Действие</div>
        </div>

        <ul class="application-list">
          <li 
            v-for="app in applications" 
            :key="app.id" 
            class="application-row">
            <p class="application-number application-row-element">{{ app.number }}</p>
            <div class="application-row-element">
              <span class="application-status">{{ getStatusText(app.status) }}</span>
            </div>
            <div class="application-result application-row-element">{{ app.result }}</div>
            <div class="application-date application-row-element">{{ app.date }}</div>
            <div class="application-edit application-row-element">
               <NuxtLink 
      :to="`/edit/${app.id}`"
      class="application-btn"
    >
      Редактировать
    </NuxtLink>
            </div>
          </li>
        </ul>
      </div>
    </main>
  </div>
</template>

<script setup>
import { useSidebar } from '~/composables/useSidebar'

const { isExpanded, toggle } = useSidebar()

const { data: applications } = await useFetch('/api/applications')

// Функция для преобразования статуса
const getStatusText = (status) => {
  const statusMap = {
    active: 'Активна'
  }
  return statusMap[status] || status
}
</script>