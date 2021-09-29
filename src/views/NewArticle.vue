<template>
  <v-main>
    <v-app-bar
        flat
        fixed
        align="center"
        height="60px"
        color="secondary"
    >
      <v-container>
        <v-row justify="center" class="py-0">
          <v-col cols="3" class="text-left pl-0">
            <v-btn icon @click="$router.back()" class="ml-n3" >
              <v-icon color="lighten-1" >mdi-arrow-left</v-icon>
            </v-btn>
          </v-col>
          <v-col cols="6">
            <div class="mt-3">
              心得笔记
            </div>
          </v-col>
          <v-col cols="3" class="text-right pr-0">
            <v-btn icon class="mr-n3">
              <v-icon color="lighten-1" size="30">mdi-check</v-icon>
            </v-btn>
          </v-col>
        </v-row>
      </v-container>
    </v-app-bar>
    <v-container class="mt-15">
      <v-row>
        <v-col class="py-0">
          <v-text-field
              label="标题"
              hint="不超过30字"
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
              hint="输入后回车添加标签"
              counter="5"
          >
            <template v-slot:selection="{ attrs, item, select, selected }">
              <v-chip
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
          @change="onChange"
      />
      <div class="v-counter theme--light text-right mt-2">{{contentCounter}} / 300</div>
    </v-container>


  </v-main>

</template>

<script>
import {baseUrl, imgPrefixUrl} from "../myConfig";
import {Quill} from "vue-quill-editor";
import {ImageExtend, QuillWatch} from "quill-image-super-solution-module";
import {printMsg} from "../util/util";

Quill.register("modules/ImageExtend", ImageExtend);

export default {
  name: "newArticle",
  data: () => ({
    chips: [],

    contentCounter:0,
    imgBaseUrl: '',
    content: '',
    // 富文本框参数设置
    editorOption: {
      modules: {
        ImageExtend: {
          loading: true,
          name: "img",
          size: 5,
          action: baseUrl + "file/saveImageFD",
          accept: "image/jpg, image/png, image/gif, image/jpeg",
          response: (res) => {
            printMsg(res)
            return baseUrl + imgPrefixUrl + res;
          },
          headers: (xhr) => {
            xhr.setRequestHeader("Authorization", window.localStorage.getItem("token"));
          },
          sizeError: () => {
            alert("图片大小超过 5 M");
          },

        },
        toolbar: {
          container: [
            [{'size': ['small', false, 'large']}],
            ['bold', 'italic'],
            [{'header': 1}, {'header': 2}],
            [{'list': 'ordered'}, {'list': 'bullet'}],
            [{'color': []}, {'background': []}],
            [{'align': []}],
            ['clean'],
            ["link","image", "video"]
          ],
          handlers: {
            image: function () {
              QuillWatch.emit(this.quill.id);
            },
          },

        },
      }
    }
  }),
  methods: {
    remove(item) {
      this.chips.splice(this.chips.indexOf(item), 1)
      this.chips = [...this.chips]
    },
    onChange(val){
      this.contentCounter = val.quill.getLength()-1
    }
  },
  computed:{
  }

}
</script>

<style scoped>
.editor {
}
</style>
