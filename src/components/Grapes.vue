<!-- src/views/Grapes.vue -->
<template>
  <v-app>
    <v-app-bar density="comfortable" flat>
      <v-app-bar-title>Page Editor</v-app-bar-title>
      <v-spacer />
      <v-btn variant="text" @click="save">Сохранить</v-btn>
      <v-btn variant="text" @click="downloadHtml">Экспорт HTML</v-btn>
      <v-btn variant="text" color="error" @click="clearAll">Очистить</v-btn>
    </v-app-bar>

    <v-main>
      <div ref="editorRef" style="height: calc(100vh - 64px)"></div>
    </v-main>
  </v-app>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import grapesjs from 'grapesjs'
import 'grapesjs/dist/css/grapes.min.css'

// Плагины (важно просто импортнуть, чтобы они зарегистрировались)
import 'grapesjs-preset-webpage'
import 'grapesjs-blocks-basic'
// import 'grapesjs-forms'
import 'grapesjs-navbar'

let editor: import('grapesjs').Editor
const editorRef = ref<HTMLDivElement | null>(null)

onMounted(() => {
  editor = grapesjs.init({
    container: editorRef.value as HTMLElement,
    height: '100%',
    fromElement: false,

    // Автосейв в localStorage — удобно для команды при прототипировании
    storageManager: {
      type: 'local',
      autosave: true,
      autoload: true,
      stepsBeforeSave: 3,
      options: { local: { key: 'gjs-project-v1' } },
    },

    // Включаем все перечисленные плагины
    plugins: ['gjs-preset-webpage', 'grapesjs-blocks-basic', 'grapesjs-forms', 'grapesjs-navbar'],
    pluginsOpts: {
      'gjs-preset-webpage': {
        // Оставим дефолтные блоки страницы
        modalImportButton: 'Импорт',
        navbarOpts: false,
      },
      'grapesjs-blocks-basic': {
        flexGrid: true, // добавит простую сетку
      },
      // 'grapesjs-forms' и 'grapesjs-navbar' обычно не требуют опций по умолчанию
    },
  })

  // Пара своих блоков под “лендинг”
  editor.BlockManager.add('hero', {
    label: 'Hero',
    category: 'Sections',
    content: `
      <section style="padding:64px 16px;text-align:center;background:#f5f5f7">
        <h1 style="margin:0 0 12px;font-size:40px;">Заголовок</h1>
        <p style="margin:0 0 24px;color:#555;">Подзаголовок с описанием</p>
        <a class="btn" href="#" style="display:inline-block;padding:12px 20px;border-radius:8px;background:#1976d2;color:#fff;text-decoration:none;">Кнопка</a>
      </section>
    `,
  })

  editor.BlockManager.add('simple-text', {
    label: 'Текст',
    category: 'Базовые',
    content: '<p>Ваш текст здесь</p>'
  })

  // Пустой div
  editor.BlockManager.add('empty-div', {
    label: 'Пустой контейнер',
    category: 'Базовые',
    content: '<div style="min-height:50px;border:1px dashed #aaa;"></div>'
  })

    editor.BlockManager.add('simple-button', {
      label: 'Кнопка',
      category: 'Базовые',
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

    // Блок формы
    editor.BlockManager.add('simple-form', {
      label: 'Форма',
      category: 'Базовые',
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
        </form>
      `
    })


    editor.BlockManager.add('simple-image', {
      label: 'Картинка',
      category: 'Базовые',
      content: {
        type: 'image',
        style: { width: '100%', height: 'auto' },
        // Можно задать дефолтную картинку
        src: 'https://via.placeholder.com/600x400?text=Image'
      }
    })
  

  editor.BlockManager.add('features-3col', {
    label: 'Features 3 col',
    category: 'Sections',
    content: `
      <section style="padding:48px 16px;max-width:1100px;margin:0 auto;">
        <div style="display:grid;gap:16px;grid-template-columns:repeat(3,minmax(0,1fr));">
          <div style="padding:16px;border:1px solid #eee;border-radius:12px;">
            <h3>Фича 1</h3><p>Описание</p>
          </div>
          <div style="padding:16px;border:1px solid #eee;border-radius:12px;">
            <h3>Фича 2</h3><p>Описание</p>
          </div>
          <div style="padding:16px;border:1px solid #eee;border-radius:12px;">
            <h3>Фича 3</h3><p>Описание</p>
          </div>
        </div>
      </section>
    `,
  })
})

function save() {
  editor.store()
}

function downloadHtml() {
  const html = editor.getHtml()
  const css = editor.getCss()
  const blob = new Blob([`<style>${css}</style>\n${html}`], { type: 'text/html;charset=utf-8' })
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob)
  a.download = 'page.html'
  a.click()
  URL.revokeObjectURL(a.href)
}

function clearAll() {
  editor.DomComponents.clear()
  editor.CssComposer.clear()
}

onBeforeUnmount(() => {
  editor?.destroy()
})
</script>

<style>
/* На всякий случай, чтобы высота считалась корректно */
html,
body,
#app {
  height: 100%;
}
</style>
