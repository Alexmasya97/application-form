<template>
<div class="main-wrapper">
     <main class="main-content">
        <div class="product-section__header">
            <NuxtLink 
                to="/" 
                class="product-section__header-button"
            ></NuxtLink> 
            <h2 class="product-section__header-title">Товары</h2>
        </div>

        <div class="product-section__save-container">

          <button class="product-section__save-btn">Сохранить</button>
        </div>


        <form class="goods-table">
            <div class="goods-table-header">
                <div class="goods-table-header-title">Название</div>
                <div class="goods-table-header-title">Количество</div>
                <div class="goods-table-header-title">Цена</div>
                <div class="goods-table-header-title">Цвет</div>
            </div>
            <ul class="goods-list">
                <li 
                     v-for="(product, index) in applicationProducts"  
                    :key="product.id" 
                    class="goods-item">

                    <div class="goods-name goods-item-element">
                         {{ product.name }}
                    </div>

                    <div class="goods-quantity goods-item-element">
                        <input
                        type="number"
                        min="0" 
                        step="1"
                        v-model="product.quantity" 
                        class="goods-quantity-input">
                    </div>

                    <div class="goods-price goods-item-element">
                        <input 
                        type="number" 
                        min="0" 
                        step="0.01" 
                        v-model="product.price"
                        class="goods-price-input">
                    </div>

                    <div class="goods-color goods-item-element">
                        <select 
                            v-model="product.color" 
                            class="goods-color-select"
                        >
                            <option value="" disabled selected>Select</option>
                            <option 
                                v-for="availableColor in getAvailableColors(product)" 
                                :key="availableColor.value"
                                :value="availableColor.value"
                            >
                                {{ availableColor.label }}
                            </option>
                        </select>
                    </div>
                </li>
            </ul>
        </form>
    </main>
</div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'

const route = useRoute()
const applicationId = parseInt(route.params.id)

const applicationProducts = ref([])

const colorTranslations = {
  'black': 'Черный',
  'white': 'Белый',
  'silver': 'Серебристый',
  'gold': 'Золотой',
  'blue': 'Синий',
}

const getAvailableColors = (product) => {
  if (!product.availableColors || !Array.isArray(product.availableColors)) {
    return []
  }
  
  return product.availableColors.map(color => ({
    value: color,
    label: colorTranslations[color] || color
  }))
}

const fetchDataWithDelay = async () => {
  
  await new Promise(resolve => setTimeout(resolve, 2000))
  
  const { productsData } = await import('~/data/products')
  const { applicationsData } = await import('~/data/applications')
  
  const application = applicationsData.find(app => app.id === applicationId)
  
  if (!application) return []
  
  return application.products.map(productId => {
    const originalProduct = productsData.find(p => p.id === productId)
    if (!originalProduct) return null
    
    return { 
      ...originalProduct,
      color: '' 
    }
  }).filter(Boolean)
}

onMounted(async () => {
  applicationProducts.value = await fetchDataWithDelay()
})
</script>