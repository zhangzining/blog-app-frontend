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
              v-model="form.title"
              :rules="[rules.required,rules.maxLength(40)]"
              :counter="40"
          ></v-text-field>
        </v-col>
        <v-col cols="12">
          <v-textarea
              label="文章简介"
              v-model="form.tags"
              :rules="[rules.maxLength(50)]"
              :counter="50"
          ></v-textarea>
        </v-col>
        <v-col cols="12">
          <v-textarea
              label="文章内容"
              v-model="form.content"
              :rules="[rules.maxLength(150)]"
              :counter="150"
          ></v-textarea>
        </v-col>
<!--        <v-col sm="8" cols="12">-->
<!--          <my-image-upload-->
<!--              @onUpdate="onImgUpdate"-->
<!--          >-->

<!--          </my-image-upload>-->
<!--        </v-col>-->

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
import {printMsg, rules} from "../../util/util";
import MyImageUpload from "../../components/MyImageUpload";

export default {
  name: "newProduction",
  components: {MyImageUpload},
  data: () => ({
    rules: rules,
    form: {
      title: '',
      tags: '',
      content: '',
      type:'article',
      publisher: '',
    },
    pictures: [],
    overlay: false,
  }),
  methods: {
    onImgUpdate(imgs) {
      if (imgs.new) {
        printMsg('new images: ' + imgs.new,this)
      }
      if (imgs.old) {
        printMsg('old images: ' + imgs.old,this)
      }
      this.form.pictures = imgs.new
    },
    submitAdd() {
      this.overlay = true
      this.doCommit()
    },
    doCommit() {
      printMsg("准备提交的数据：",this)
      printMsg(this.form,this)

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
    }
  },
  mounted() {
  }
}
</script>

<style scoped>

</style>
