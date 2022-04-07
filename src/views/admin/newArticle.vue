<template>
  <v-container fluid>
    <v-row>
      <v-col>
        <v-toolbar flat color="secondary">
          <v-toolbar-title>新建文章</v-toolbar-title>
          <v-spacer></v-spacer>
          <v-btn icon @click="submitAdd()">
            <v-icon>mdi-check</v-icon>
          </v-btn>
        </v-toolbar>
      </v-col>
    </v-row>
    <v-form ref="form1" class="full-width px-3">
      <v-row>
        <v-col cols="12">
          <v-text-field
              label="标题"
              ref="title"
              v-model="form.title"
              :rules="[rules.required,rules.maxLength(40)]"
              :counter="40"
          ></v-text-field>
        </v-col>
        <v-col sm="6" cols="12">
          <v-text-field
              label="奖励时间(分钟)"
              v-model="form.bonusTime"
              :rules="[rules.required,rules.maxLength(30)]"
              :counter="30"
          ></v-text-field>
        </v-col>
        <v-col sm="6" cols="12">
          <v-text-field
              label="奖励分数"
              type="number"
              v-model="form.bonusScore"
              :rules="[rules.required,rules.maxLength(20)]"
          ></v-text-field>
        </v-col>
        <v-col cols="12">
          <v-textarea
              label="文章简介"
              ref="summary"
              placeholder="留空则自动使用内容填充"
              v-model="form.tags"
              :rules="[rules.maxLength(50)]"
              :counter="50"
          ></v-textarea>
        </v-col>
        <v-col sm="12" cols="12">
          <my-image-upload
              max-count="1"
              @onUpdate="onImgUpdate"
          >

          </my-image-upload>
        </v-col>
        <v-col cols="12">
          <quill-editor
              v-model="content"
              :options="editorOption"
              class="editor"
              ref="myQuillEditor"
              @change="onChange"
          />
          <div class="v-counter theme--light text-right mt-2 " :class="contentCounter>300?'red--text':''">{{contentCounter}} / 300</div>
        </v-col>

      </v-row>
    </v-form>
    <v-overlay :value="overlay">
      <v-progress-circular
          indeterminate
          size="80"
      ></v-progress-circular>
      <v-card-text class="text-center px-0">正在保存</v-card-text>
    </v-overlay>
  </v-container>
</template>

<script>
import {baseUrl, imgPrefixUrl} from "../../myConfig";
import {Quill,quillEditor} from "vue-quill-editor";
import {ImageExtend, QuillWatch} from "quill-image-super-solution-module";
import {printMsg, rules,utf8_to_b64} from "../../util/util";

import MyImageUpload from "../../components/MyImageUpload";

Quill.register("modules/ImageExtend", ImageExtend);


export default {
  name: "newArticle",
  components:{quillEditor,MyImageUpload},
  data: () => ({
    contentCounter:'0',
    content:'',
    rules: rules,
    form: {
      title: '',
      tags: '',
      bonusTime: '',
      bonusScore: '',
      content: '',
      type:'article',
      publisher: '',
      coverImage: '',
    },
    pictures: [],
    overlay: false,
    editor:'',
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
            printMsg(res,this)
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
    processContent(){
      // 处理content中的图片和链接的url
      this.form.content = this.content.replaceAll('target="_blank"','target="_self"')
      this.form.content = this.form.content.replaceAll(baseUrl+imgPrefixUrl,'')
      // this.form.content = this.form.content.replace(/src="(.*?)"/,`src="${baseUrl+imgPrefixUrl}$1"`)
    },
    onImgUpdate(imgs) {
      if (imgs.new) {
        printMsg('new images: ' + imgs.new,this)
      }
      if (imgs.old) {
        printMsg('old images: ' + imgs.old,this)
      }
      this.pictures = imgs.new
    },
    submitAdd() {
      if (!this.$refs['form1'].validate()){
        return
      }

      this.overlay = true

      if (this.pictures.length > 0) {
        let data = {base64Files: this.pictures}
        this.$http.post('file/saveImages', data).then(res => {
          this.form.coverImage = res.data.map(a => a.fileName).join(',')
          this.doCommit()
        }).catch(res => {
          this.overlay = false
          printMsg(res.msg,this)
        })
      } else {
        this.pictures = ''
        this.doCommit()
      }
    },
    onChange(val){
      this.contentCounter = val.quill.getLength()-1
      this.editor = val
    },
    doCommit() {
      this.processContent()
      printMsg(this.form.content,this)

      //校验表单
      if (!this.$refs['title'].validate(true) || !this.$refs['title'].validate(true)){
        return;
      }
      if (this.contentCounter>300){
        this.$emit('toast','文章内容太长啦')
        return
      }else if (this.contentCounter===0){
        this.$emit('toast','文章内容不能为空')
        return
      }

      if(!this.form.tags){
        this.form.tags = this.editor.quill.getText().trim().replaceAll("\n"," ").substring(0,50)
      }

      printMsg("准备提交的数据：",this)
      printMsg(this.form,this)

      // 对内容进行base64编码
      if (this.form.content){
        this.form.content = utf8_to_b64(this.form.content)
      }

      let data = this.form
      data.publisher = this.$store.state.uid
      this.$http.post('article/addArticle', data).then(res => {
        this.$emit('toast',"添加成功")
        this.$emit('closeTab',{title: '新建文章', route: '/admin/newArticle'})
        this.overlay = false
      }).catch(res => {
        this.$emit("toast",res.msg)
        this.overlay = false
      })
    },
  },
  mounted() {
  }
}
</script>

<style scoped>

</style>
