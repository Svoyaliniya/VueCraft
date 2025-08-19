<!-- Editor-page -->
<template>
  <v-app>
    <v-main>
      <div ref="editorRef" style="height: calc(100vh - 64px)"></div>
    </v-main>
  </v-app>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import grapesjs from 'grapesjs'
import 'grapesjs/dist/css/grapes.min.css'

import 'grapesjs-preset-webpage'
import 'grapesjs-blocks-basic'
import 'grapesjs-navbar'

let editor: import('grapesjs').Editor
const editorRef = ref<HTMLDivElement | null>(null)

onMounted(() => {
  editor = grapesjs.init({
    container: editorRef.value as HTMLElement,
    height: '100%',
    fromElement: false,

    storageManager: {
      type: 'local',
      autosave: true,
      autoload: true,
      stepsBeforeSave: 3,
      options: { local: { key: 'gjs-project-v1' } },
    },

    plugins: ['gjs-preset-webpage', 'grapesjs-blocks-basic', 'grapesjs-forms', 'grapesjs-navbar'],
    pluginsOpts: {
      'gjs-preset-webpage': {
        modalImportButton: 'Импорт',
        navbarOpts: false,
      },
      'grapesjs-blocks-basic': {
        flexGrid: true,
      },
    },
  })


  // Макеты
  editor.BlockManager.add('empty-div', { // empty-div
    label: 'Контейнер',
    category: 'Макет',
    content: '<div style="min-height:50px;border:1px dashed #aaa;"></div>'
  })

  // Базовый
  editor.BlockManager.add('simple-title', { // simple-title
    label: 'Заголовок',
    category: 'Базовый',
    content: '<h2>Введите текст заголовка</h2>'
  })

  editor.BlockManager.add('simple-image', { // simple-image
    label: 'Изображение',
    category: 'Базовый',
    content: {
      type: 'image',
      style: { width: '100%', height: 'auto' },
      src: 'https://via.placeholder.com/600x400?text=Image'
    }
  })

  editor.BlockManager.add('simple-text', { // simple-text
    label: 'Текстовый редактор',
    category: 'Базовый',
    content: '<p>Проснувшись однажды утром после беспокойного сна, Грегор Замза обнаружил, что он у себя в постели превратился в страшное насекомое.</p>'
  })

  editor.BlockManager.add('youtube-video', { // yt-video
  label: 'Видео',
  category: 'Базовый',
  content: `
    <div style="position:relative; padding-bottom:56.25%; height:0; overflow:hidden;">
      <iframe src="https://youtu.be/a3ICNMQW7Ok?si=N9483kDLnu5ENQtU"
        frameborder="0"
        allowfullscreen
        style="position:absolute; top:0; left:0; width:100%; height:100%;">
      </iframe>
    </div>`
  })


  editor.BlockManager.add('simple-button', { // simple-button
    label: 'Кнопка',
    category: 'Базовый',
    content: `<a href="#" 
                 style="display:inline-block;
                        padding:10px 20px;
                        background:#1976d2;
                        color:#fff;
                        border-radius:4px;
                        text-decoration:none;">
                Кнопка
              </a>`
  })

  editor.BlockManager.add('divider', { // divider
    label: 'Разделитель',
    category: 'Базовый',
    content: `<hr style="border: none; border-top: 1px solid #ccc; margin: 20px 0;" />`
  })

  editor.BlockManager.add('spacer', { // spacer
    label: 'Интервал',
    category: 'Базовый',
    content: `<div style="height:40px;"></div>`
  })

  
  editor.BlockManager.add('simple-form', {
    label: 'Form',
    category: 'Pro',
    content: `
      <form style="max-width:400px; padding:20px; border:1px solid #ccc; border-radius:8px;">
        <div style="margin-bottom:10px;">
          <label>Имя</label><br>
          <input type="text" name="name" placeholder="Ваше имя" style="width:100%; padding:8px;"/>
        </div>
        <div style="margin-bottom:10px;">
          <label>Email</label><br>
          <input type="email" name="email" placeholder="Ваш email" style="width:100%; padding:8px;"/>
        </div>
        <div style="margin-bottom:10px;">
          <label>Сообщение</label><br>
          <textarea name="message" rows="4" placeholder="Ваше сообщение" style="width:100%; padding:8px;"></textarea>
        </div>
        <button type="submit" style="padding:10px 20px; background:#1976d2; color:#fff; border:none; border-radius:4px;">
          Отправить
        </button>
      </form>`
  })
    
})

onBeforeUnmount(() => {
  editor?.destroy()
})
</script>

<style>
html,
body,
#app {
  height: 100%;
}
</style>
