<template>
  <v-main>
    <v-app-bar
        class="pt-1"
        flat
        fixed
        align="center"
        height="60px"
        color="secondary"
    >

      <v-btn icon @click="$router.back()">
        <v-icon color="lighten-1">mdi-arrow-left</v-icon>
      </v-btn>
      <v-card-title>
        新建文章
      </v-card-title>
      <v-btn icon class="ml-auto">
        <v-icon color="lighten-1" size="30">mdi-check</v-icon>
      </v-btn>

    </v-app-bar>
    <v-container class="mt-15">
      <v-row>
        <v-col class="py-0">
          <v-text-field
              label="标题"
              hint="不超过20字"
          ></v-text-field>
        </v-col>
      </v-row>
      <v-row>
        <v-col class="py-0">
          <v-combobox
              v-model="chips"
              chips
              clearable
              label="添加标签"
              multiple
              counter="5"
          >
            <template v-slot:selection="{ attrs, item, select, selected }">
              <v-chip
                  small
                  v-bind="attrs"
                  :input-value="selected"
                  close
                  @click="select"
                  @click:close="remove(item)"
              >
                {{ item }}
              </v-chip>
            </template>
          </v-combobox>
        </v-col>
      </v-row>
    </v-container>
    <v-container>
      <quill-editor
          v-model="content"
          :options="editorOption"
          class="editor"
          ref="myQuillEditor"
      />
    </v-container>


  </v-main>

</template>

<script>
import { Quill,quillEditor } from 'vue-quill-editor'
import ImageResize from 'quill-image-resize-module'
import {container, ImageExtend, QuillWatch} from 'quill-image-extend-module'

Quill.register('modules/ImageExtend', ImageExtend)
Quill.register('modules/imageResize', ImageResize)

export default {
  name: "newArticle",
  components: {quillEditor},
  data:()=>({
    chips: ['Programming', 'Playing video games', 'Watching movies', 'Sleeping'],

    content: '',
    // 富文本框参数设置
    editorOption: {
      modules: {
        history: {
          delay: 1000,
          maxStack: 50,
          userOnly: false
        },
        imageResize: {
          modules: [ 'Resize', 'DisplaySize', 'Toolbar' ]
        },
        ImageExtend: {
          name: 'img',
          size: 2,  // 单位为M, 1M = 1024KB
          action: '',
          headers: (xhr) => {
          },
          response: (res) => {
            return res.info
          }
        },
        toolbar: {
          container:[
            [{ 'size': ['small', false, 'large'] }],
            ['bold', 'italic'],
            [{ 'header': 1 }, { 'header': 2 }],
            [{ 'list': 'ordered'}, { 'list': 'bullet' }],
            ['link', 'image'],
            [{ 'color': [] }, { 'background': [] }],
            [{ 'align': [] }],
            ['clean']
          ],
          handlers: {
            'image': function () {
              QuillWatch.emit(this.quill.id)
            }
          }
        }
      }
    }
  }),
  methods:{
    remove (item) {
      this.chips.splice(this.chips.indexOf(item), 1)
      this.chips = [...this.chips]
    },
  }

}
</script>

<style scoped>
.editor{
  height: 500px;
}
</style>
